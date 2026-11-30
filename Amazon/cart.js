// cart.js - renders the cart from the store; every action mutates real state

(function () {
    'use strict';

    var FREE_SHIPPING_FROM = 35;
    var SAVED_KEY = 'amazon-clone.saved';

    function el(id) {
        return document.getElementById(id);
    }

    // "Saved for later" - a second, simpler list beside the cart

    function readSaved() {
        try {
            var raw = JSON.parse(localStorage.getItem(SAVED_KEY));
            return Array.isArray(raw) ? raw.filter(function (id) { return typeof id === 'string'; }) : [];
        } catch (err) {
            return [];
        }
    }

    function writeSaved(ids) {
        try {
            localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
        } catch (err) {
            // Storage unavailable - saved items will not persist.
        }
        render();
    }

    // Line rendering

    function deliveryDate() {
        var date = new Date();
        date.setDate(date.getDate() + 4);
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }

    function qtyOptions(selected) {
        var options = ['<option value="0">Qty: 0 (Delete)</option>'];
        for (var i = 1; i <= 10; i += 1) {
            options.push('<option value="' + i + '"' + (i === selected ? ' selected' : '') +
                '>Qty: ' + i + '</option>');
        }
        return options.join('');
    }

    function specsMarkup(product) {
        var specs = product.specs;
        if (!specs) return '';
        var keys = Object.keys(specs).filter(function (key) {
            return key !== 'Brand' && key !== 'Model Name';
        });
        if (!keys.length) return '';
        return '<dl class="cart-line-specs">' + keys.map(function (key) {
            return '<dt>' + window.UI.escapeHtml(key) + ':</dt>' +
                '<dd>' + window.UI.escapeHtml(specs[key]) + '</dd>';
        }).join('') + '</dl>';
    }

    function lineMarkup(line) {
        var UI = window.UI;
        var product = line.product;

        return '' +
            '<article class="cart-line" data-id="' + product.id + '">' +
            '<a class="cart-line-media" href="' + UI.productHref(product) + '">' +
            '<img src="' + product.image + '" alt="' + UI.escapeHtml(product.alt) + '" loading="lazy">' +
            '</a>' +
            '<div>' +
            '<div class="cart-line-head">' +
            '<a class="cart-line-title" href="' + UI.productHref(product) + '">' +
            UI.escapeHtml(product.title) + '</a>' +
            '<span class="cart-line-price">' + UI.money(product.price * line.qty) + '</span>' +
            '</div>' +
            (product.badge
                ? '<p class="cart-line-bestseller"><span>' + UI.escapeHtml(product.badge) + '</span> in ' +
                UI.escapeHtml(product.badgeCategory || product.category) + '</p>'
                : '') +
            '<p class="cart-line-stock">In Stock</p>' +
            '<p class="cart-line-delivery">Free delivery <strong>' + deliveryDate() +
            '</strong> available at checkout</p>' +
            '<p class="cart-line-returns">FREE Returns</p>' +
            '<p class="cart-line-gift">Gift options not available. <a href="#gift-options">Learn more</a></p>' +
            specsMarkup(product) +
            '<div class="cart-line-actions">' +
            '<label class="sr-only" for="qty-' + product.id + '">Quantity of ' +
            UI.escapeHtml(product.title.slice(0, 40)) + '</label>' +
            '<select class="cart-qty" id="qty-' + product.id + '" data-action="qty">' +
            qtyOptions(line.qty) + '</select>' +
            '<span class="divider" aria-hidden="true"></span>' +
            '<button class="cart-action" type="button" data-action="delete">Delete</button>' +
            '<span class="divider" aria-hidden="true"></span>' +
            '<button class="cart-action" type="button" data-action="save">Save for later</button>' +
            '<span class="divider" aria-hidden="true"></span>' +
            '<button class="cart-action" type="button" data-action="share">Share</button>' +
            '</div>' +
            '</div>' +
            '</article>';
    }

    function savedMarkup(products) {
        if (!products.length) return '';
        return '' +
            '<section class="cart-saved">' +
            '<h2 class="cart-line-title" style="font-size:21px;margin:24px 0 4px">Saved for later (' +
            products.length + ')</h2>' +
            products.map(function (product) {
                return '<article class="cart-line" data-id="' + product.id + '">' +
                    '<a class="cart-line-media" href="' + window.UI.productHref(product) + '">' +
                    '<img src="' + product.image + '" alt="' + window.UI.escapeHtml(product.alt) +
                    '" loading="lazy">' +
                    '</a>' +
                    '<div>' +
                    '<div class="cart-line-head">' +
                    '<a class="cart-line-title" href="' + window.UI.productHref(product) + '">' +
                    window.UI.escapeHtml(product.title) + '</a>' +
                    '<span class="cart-line-price">' + window.UI.money(product.price) + '</span>' +
                    '</div>' +
                    '<p class="cart-line-stock">In Stock</p>' +
                    '<div class="cart-line-actions">' +
                    '<button class="cart-action" type="button" data-action="move-to-cart">Move to cart</button>' +
                    '<span class="divider" aria-hidden="true"></span>' +
                    '<button class="cart-action" type="button" data-action="remove-saved">Delete</button>' +
                    '</div>' +
                    '</div>' +
                    '</article>';
            }).join('') +
            '</section>';
    }

    function emptyMarkup() {
        return '' +
            '<div class="cart-empty">' +
            '<h2>Your Amazon Cart is empty</h2>' +
            '<p>Your shopping cart lives to serve. Give it purpose &mdash; fill it with ' +
            'groceries, clothing, household supplies, electronics and more.</p>' +
            '<a class="btn btn-primary btn-square" href="index.html">Continue shopping</a>' +
            '<img class="cart-empty-banner" src="asset/cart_banner.png" ' +
            'alt="Get $100 off instantly upon approval for the Amazon Visa card" loading="lazy">' +
            '</div>';
    }

    // Render

    function render() {
        var UI = window.UI;
        var lines = window.Store.lines();
        var count = lines.reduce(function (sum, l) { return sum + l.qty; }, 0);
        var subtotal = window.Store.subtotal();

        var savedProducts = readSaved()
            .map(function (id) { return window.CATALOG.byId(id); })
            .filter(Boolean);

        el('cart-lines').innerHTML =
            (lines.length ? lines.map(lineMarkup).join('') : emptyMarkup()) +
            savedMarkup(savedProducts);

        var subtotalLine = el('cart-subtotal-line');
        var summary = el('cart-summary');

        subtotalLine.hidden = !lines.length;
        summary.hidden = !lines.length;
        document.querySelector('.cart-head .price-column').hidden = !lines.length;

        if (!lines.length) {
            document.title = 'Shopping Cart - Amazon Clone';
            return;
        }

        var label = 'Subtotal (' + count + (count === 1 ? ' item' : ' items') + '): ';
        subtotalLine.innerHTML = label + '<strong>' + UI.money(subtotal) + '</strong>';
        el('cart-summary-total').innerHTML = label + '<strong>' + UI.money(subtotal) + '</strong>';

        var shortfall = FREE_SHIPPING_FROM - subtotal;
        el('cart-free-delivery').innerHTML = shortfall > 0
            ? '<span>Add <strong>' + UI.money(shortfall) + '</strong> of eligible items to your order ' +
            'to qualify for FREE Shipping. <a href="index.html">Shop now</a></span>'
            : '<span class="tick" aria-hidden="true"></span>' +
            '<span>Your order qualifies for FREE Shipping. ' +
            '<strong>Choose this option at checkout.</strong> <a href="#shipping">See details</a></span>';

        document.title = 'Shopping Cart (' + count + ') - Amazon Clone';
    }

    // Interaction

    function share(product) {
        var url = new URL(window.UI.productHref(product), window.location.href).href;
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(function () {
                window.UI.toast('Product link copied to clipboard');
            }, function () {
                window.UI.toast(url);
            });
        } else {
            window.UI.toast(url);
        }
    }

    function wire() {
        var container = el('cart-lines');

        container.addEventListener('click', function (evt) {
            var button = evt.target.closest('[data-action]');
            if (!button || button.tagName === 'SELECT') return;

            var id = button.closest('.cart-line').dataset.id;
            var product = window.CATALOG.byId(id);
            var action = button.dataset.action;

            if (action === 'delete') {
                window.Store.remove(id);
                window.UI.toast('Removed from cart');
            } else if (action === 'save') {
                window.Store.remove(id);
                var saved = readSaved();
                if (saved.indexOf(id) === -1) saved.push(id);
                writeSaved(saved);
                window.UI.toast('Saved for later');
            } else if (action === 'move-to-cart') {
                writeSaved(readSaved().filter(function (other) { return other !== id; }));
                window.Store.add(id, 1);
                window.UI.toast('Moved to cart');
            } else if (action === 'remove-saved') {
                writeSaved(readSaved().filter(function (other) { return other !== id; }));
                window.UI.toast('Removed from saved items');
            } else if (action === 'share' && product) {
                share(product);
            }
        });

        container.addEventListener('change', function (evt) {
            var select = evt.target.closest('select[data-action="qty"]');
            if (!select) return;
            var id = select.closest('.cart-line').dataset.id;
            var qty = parseInt(select.value, 10);
            window.Store.setQty(id, qty);
            if (qty === 0) window.UI.toast('Removed from cart');
        });

        el('cart-checkout').addEventListener('click', function () {
            window.UI.toast('Checkout is not part of this front-end demo');
        });

        document.addEventListener('cart:change', render);
        document.addEventListener('cart:external', render);
    }

    document.addEventListener('DOMContentLoaded', function () {
        render();
        wire();
    });
}());
