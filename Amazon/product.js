// product.js - renders the product named by ?id=, wires gallery, colors and add-to-cart

(function () {
    'use strict';

    var DEFAULT_ID = 'bengoo-g9000';

    function el(id) {
        return document.getElementById(id);
    }

    // Delivery estimates - computed so the page never shows a stale date

    function addDays(date, days) {
        var next = new Date(date.getTime());
        next.setDate(next.getDate() + days);
        return next;
    }

    function formatDay(date) {
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    }

    function renderDelivery() {
        var now = new Date();
        el('delivery-standard').textContent = formatDay(addDays(now, 5));
        el('delivery-fastest').textContent = formatDay(addDays(now, 1));

        // Counts down to the 23:59 cut-off for next-day delivery.
        var cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 0);
        var minutes = Math.max(0, Math.round((cutoff - now) / 60000));
        el('delivery-countdown').textContent =
            Math.floor(minutes / 60) + ' hrs ' + (minutes % 60) + ' mins';
    }

    // Gallery

    function renderGallery(product) {
        var main = el('product-main-image');
        var thumbs = el('product-thumbs');

        // One photo per product - borrowing another product's image here would misrepresent the item
        var images = product.images && product.images.length ? product.images : [product.image];

        main.src = images[0];
        main.alt = product.alt;

        if (images.length < 2) {
            thumbs.hidden = true;
            return;
        }

        thumbs.hidden = false;
        thumbs.innerHTML = images.map(function (src, i) {
            return '<button class="product-thumb" type="button" data-src="' + src + '" ' +
                'aria-current="' + (i === 0) + '">' +
                '<span class="sr-only">Show image ' + (i + 1) + '</span>' +
                '<img src="' + src + '" alt="" loading="lazy">' +
                '</button>';
        }).join('');

        function select(button) {
            main.src = button.dataset.src;
            thumbs.querySelectorAll('.product-thumb').forEach(function (other) {
                other.setAttribute('aria-current', String(other === button));
            });
        }

        thumbs.querySelectorAll('.product-thumb').forEach(function (button) {
            button.addEventListener('click', function () { select(button); });
            button.addEventListener('mouseenter', function () { select(button); });
        });
    }

    // Page render

    function renderProduct(product) {
        var UI = window.UI;
        var parts = UI.priceParts(product.price);
        var off = UI.discount(product);

        document.title = product.title.slice(0, 60) + ' - Amazon Clone';

        // Breadcrumb
        var trail = product.breadcrumb || [product.category];
        el('breadcrumb').innerHTML = trail.map(function (step, i) {
            var last = i === trail.length - 1;
            return '<li>' + (last
                ? '<span aria-current="page">' + UI.escapeHtml(step) + '</span>'
                : '<a href="index.html?c=' + encodeURIComponent(step) + '">' + UI.escapeHtml(step) + '</a>'
            ) + '</li>';
        }).join('');

        // Headline
        el('product-title').textContent = product.title;
        el('brand-store').textContent = 'Visit the ' + product.brand + ' Store';
        el('product-score').textContent = product.rating.toFixed(1);
        el('product-stars').innerHTML = UI.starsMarkup(product);
        el('product-review-count').textContent =
            product.ratingCount.toLocaleString('en-US') + ' ratings';

        if (product.badge) {
            var badge = el('product-best-seller');
            badge.hidden = false;
            badge.innerHTML = '<span class="best-seller-tag">' + UI.escapeHtml(product.badge) + '</span>' +
                ' in ' + UI.escapeHtml(product.badgeCategory || product.category);
        }
        if (product.boughtRecently) {
            var bought = el('product-bought');
            bought.hidden = false;
            bought.textContent = product.boughtRecently;
        }

        // Price
        if (off) {
            var discountEl = el('product-discount');
            discountEl.hidden = false;
            discountEl.textContent = '-' + off + '%';
        }
        el('product-price').innerHTML =
            '$<span class="amount">' + parts.whole + '</span>.' + parts.cents;

        if (product.listPrice > product.price) {
            var list = el('product-list-price');
            list.hidden = false;
            list.innerHTML = 'List Price: <s>' + UI.money(product.listPrice) + '</s>';
        }
        if (product.primeOffer) {
            var prime = el('product-prime-offer');
            prime.hidden = false;
            prime.innerHTML = '<span class="accent">Join Prime to buy this item at ' +
                UI.money(product.primeOffer) + '</span>';
        }

        // Colors
        if (product.colors && product.colors.length > 1) {
            var wrap = el('product-colors');
            wrap.hidden = false;
            el('product-color-name').textContent = product.selectedColor;
            el('product-color-options').innerHTML = product.colors.map(function (color) {
                return '<button class="color-option" type="button" data-color="' +
                    UI.escapeHtml(color) + '" aria-pressed="' + (color === product.selectedColor) + '">' +
                    '<img src="' + product.image + '" alt="" loading="lazy">' +
                    '<span>' + UI.escapeHtml(color) + '</span>' +
                    '</button>';
            }).join('');

            el('product-color-options').addEventListener('click', function (evt) {
                var button = evt.target.closest('.color-option');
                if (!button) return;
                el('product-color-name').textContent = button.dataset.color;
                this.querySelectorAll('.color-option').forEach(function (other) {
                    other.setAttribute('aria-pressed', String(other === button));
                });
            });
        }

        // Specs
        var specs = product.specs || {};
        var specKeys = Object.keys(specs);
        el('product-specs').hidden = !specKeys.length;
        el('product-specs').innerHTML = specKeys.map(function (key) {
            return '<dt>' + UI.escapeHtml(key) + '</dt><dd>' + UI.escapeHtml(specs[key]) + '</dd>';
        }).join('');

        // Description - the rule above it only earns its place if copy follows
        var hasBullets = Boolean(product.bullets && product.bullets.length);
        el('product-details-rule').hidden = !hasBullets;
        if (hasBullets) {
            el('product-description').hidden = false;
            el('product-bullets').innerHTML = product.bullets.map(function (bullet) {
                return '<li><strong>' + UI.escapeHtml(bullet[0]) + ':</strong> ' +
                    UI.escapeHtml(bullet[1]) + '</li>';
            }).join('');
        }

        // Buy box
        el('buybox-price').innerHTML = '$<span class="amount">' + parts.whole + '</span>.' + parts.cents;
        el('product-seller').textContent = product.seller || product.brand;

        renderGallery(product);
        renderDelivery();

        // Related rail - same category first, then anything else.
        var sameCategory = window.CATALOG.all.filter(function (p) {
            return p.id !== product.id && p.category === product.category;
        });
        var others = window.CATALOG.all.filter(function (p) {
            return p.id !== product.id && p.category !== product.category;
        });
        el('rail-related').innerHTML = sameCategory.concat(others)
            .slice(0, 12)
            .map(function (p) { return UI.cardMarkup(p, { deal: p.rail === 'deals' }); })
            .join('');
    }

    // Actions

    function wireActions(product) {
        var qty = el('product-qty');

        // Trim back to a word boundary so the toast does not cut mid-word.
        var shortTitle = product.title.length > 48
            ? product.title.slice(0, 48).replace(/\s+\S*$/, '') + '…'
            : product.title;

        el('add-to-cart').addEventListener('click', function () {
            window.Store.add(product.id, qty.value);
            window.UI.toast('Added to cart: ' + shortTitle);
        });

        el('buy-now').addEventListener('click', function () {
            window.Store.add(product.id, qty.value);
            window.location.href = 'cart.html';
        });

        el('add-to-list').addEventListener('click', function () {
            window.UI.toast('Saved to your list');
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        var id = window.UI.param('id') || DEFAULT_ID;
        var product = window.CATALOG.byId(id) || window.CATALOG.byId(DEFAULT_ID);

        renderProduct(product);
        wireActions(product);
        window.initRails();
    });
}());
