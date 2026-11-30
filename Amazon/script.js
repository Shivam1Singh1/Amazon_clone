// script.js - shared across pages: cart store, UI helpers, nav, product rails

(function () {
    'use strict';

    // Cart store

    var KEY = 'amazon-clone.cart';

    function read() {
        try {
            var raw = JSON.parse(localStorage.getItem(KEY));
            return Array.isArray(raw) ? raw.filter(validLine) : [];
        } catch (err) {
            // Corrupt or unavailable storage (private mode, cleared quota).
            return [];
        }
    }

    function validLine(line) {
        return line && typeof line.id === 'string' && Number.isFinite(line.qty) && line.qty > 0;
    }

    function write(lines) {
        try {
            localStorage.setItem(KEY, JSON.stringify(lines));
        } catch (err) {
            // Storage unavailable - the cart simply will not persist.
        }
        document.dispatchEvent(new CustomEvent('cart:change', { detail: { lines: lines } }));
    }

    var Store = {
        // Cart lines joined to their catalogue entry. Unknown ids are dropped.
        lines: function () {
            return read()
                .map(function (line) {
                    var product = window.CATALOG.byId(line.id);
                    return product ? { product: product, qty: line.qty } : null;
                })
                .filter(Boolean);
        },
        add: function (id, qty) {
            qty = Math.max(1, parseInt(qty, 10) || 1);
            var lines = read();
            var found = lines.filter(function (l) { return l.id === id; })[0];
            if (found) {
                found.qty = Math.min(99, found.qty + qty);
            } else {
                lines.push({ id: id, qty: qty });
            }
            write(lines);
        },
        setQty: function (id, qty) {
            qty = parseInt(qty, 10) || 0;
            var lines = read().filter(function (l) {
                return l.id !== id;
            });
            if (qty > 0) lines.push({ id: id, qty: Math.min(99, qty) });
            write(lines);
        },
        remove: function (id) {
            Store.setQty(id, 0);
        },
        clear: function () {
            write([]);
        },
        count: function () {
            return read().reduce(function (sum, l) { return sum + l.qty; }, 0);
        },
        subtotal: function () {
            return Store.lines().reduce(function (sum, l) {
                return sum + l.product.price * l.qty;
            }, 0);
        }
    };

    // UI helpers

    function money(value) {
        return '$' + value.toFixed(2);
    }

    // Splits a price so the cents can be rendered small, Amazon-style.
    function priceParts(value) {
        var fixed = value.toFixed(2).split('.');
        return { whole: fixed[0], cents: fixed[1] };
    }

    function discount(product) {
        if (!product.listPrice || product.listPrice <= product.price) return 0;
        return Math.round((1 - product.price / product.listPrice) * 100);
    }

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function productHref(product) {
        return 'product.html?id=' + encodeURIComponent(product.id);
    }

    // Star bar width is driven by the rating so 4.3 reads differently to 4.8.
    function starsMarkup(product) {
        var pct = Math.round((product.rating / 5) * 100);
        return '<span class="stars" style="width:' + (80 * pct / 100).toFixed(1) + 'px" ' +
            'role="img" aria-label="' + product.rating + ' out of 5 stars"></span>';
    }

    function cardMarkup(product, options) {
        var opts = options || {};
        var off = discount(product);
        var parts = priceParts(product.price);

        return '' +
            '<a class="product-card" href="' + productHref(product) + '">' +
            '<div class="product-card-media">' +
            '<img src="' + product.image + '" alt="' + escapeHtml(product.alt) + '" loading="lazy" decoding="async">' +
            '</div>' +
            (opts.deal && off
                ? '<p class="deal-badge"><span>' + off + '% off</span> Deal</p>'
                : '') +
            '<p class="product-card-title">' + escapeHtml(product.title) + '</p>' +
            '<p class="product-card-rating">' + starsMarkup(product) +
            '<span>' + product.ratingCount.toLocaleString('en-US') + '</span></p>' +
            '<p class="product-card-price"><span class="currency">$</span>' +
            parts.whole + '<span class="currency">' + parts.cents + '</span></p>' +
            (product.listPrice > product.price
                ? '<p class="product-card-list">List: <s>' + money(product.listPrice) + '</s></p>'
                : '') +
            '</a>';
    }

    var toastTimer;

    function toast(message) {
        var el = document.querySelector('.toast');
        if (!el) {
            el = document.createElement('div');
            el.className = 'toast';
            el.setAttribute('role', 'status');
            el.setAttribute('aria-live', 'polite');
            document.body.appendChild(el);
        }
        el.textContent = message;
        // Reflow so the transition replays when toasting twice in a row.
        void el.offsetWidth;
        el.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            el.classList.remove('is-visible');
        }, 2600);
    }

    var UI = {
        money: money,
        priceParts: priceParts,
        discount: discount,
        escapeHtml: escapeHtml,
        productHref: productHref,
        starsMarkup: starsMarkup,
        cardMarkup: cardMarkup,
        toast: toast,
        // Reads a query-string value from the current URL.
        param: function (name) {
            return new URLSearchParams(window.location.search).get(name);
        }
    };

    // Navigation

    // No aria-label on the link: it would override the visible "Cart" text voice control matches on
    function syncCartBadge() {
        var count = Store.count();
        document.querySelectorAll('.cart-count').forEach(function (el) {
            el.textContent = count;
        });
        document.querySelectorAll('.nav-cart').forEach(function (el) {
            el.title = count === 1 ? '1 item in cart' : count + ' items in cart';
        });
    }

    function initNav() {
        var categorySelect = document.querySelector('.nav-search-category');
        if (categorySelect) {
            window.CATALOG.categories().forEach(function (name) {
                var option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                categorySelect.appendChild(option);
            });
            categorySelect.value = UI.param('c') || 'All';
        }

        var form = document.querySelector('.nav-search');
        var input = document.querySelector('.nav-search-input');
        if (form && input) {
            input.value = UI.param('q') || '';
            form.addEventListener('submit', function (evt) {
                evt.preventDefault();
                var params = new URLSearchParams();
                var q = input.value.trim();
                if (q) params.set('q', q);
                if (categorySelect && categorySelect.value !== 'All') {
                    params.set('c', categorySelect.value);
                }
                var query = params.toString();
                window.location.href = 'index.html' + (query ? '?' + query : '');
            });
        }

        syncCartBadge();
        document.addEventListener('cart:change', syncCartBadge);
        // Another tab changed the cart.
        window.addEventListener('storage', function (evt) {
            if (evt.key === KEY) {
                syncCartBadge();
                document.dispatchEvent(new CustomEvent('cart:external'));
            }
        });
    }

    // Horizontal product rails

    function initRail(rail) {
        var track = rail.querySelector('.rail-track');
        var prev = rail.querySelector('.rail-prev');
        var next = rail.querySelector('.rail-next');
        if (!track) return;

        // Pages fill rails after boot and call initRails again - bind once, re-measure every call
        if (rail.railSync) {
            rail.railSync();
            return;
        }

        function maxScroll() {
            return track.scrollWidth - track.clientWidth;
        }

        function syncButtons() {
            var limit = maxScroll();
            if (prev) prev.hidden = limit <= 1 || track.scrollLeft <= 1;
            if (next) next.hidden = limit <= 1 || track.scrollLeft >= limit - 1;
        }

        function page(direction) {
            track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
        }

        if (prev) prev.addEventListener('click', function () { page(-1); });
        if (next) next.addEventListener('click', function () { page(1); });

        track.addEventListener('scroll', syncButtons, { passive: true });
        window.addEventListener('resize', syncButtons);

        // Wheel scrolls the rail sideways, but only while it has room - else the page must keep scrolling
        track.addEventListener('wheel', function (evt) {
            if (Math.abs(evt.deltaY) <= Math.abs(evt.deltaX)) return;
            var limit = maxScroll();
            if (limit <= 0) return;
            var atStart = track.scrollLeft <= 0 && evt.deltaY < 0;
            var atEnd = track.scrollLeft >= limit && evt.deltaY > 0;
            if (atStart || atEnd) return;
            evt.preventDefault();
            track.scrollLeft += evt.deltaY;
        }, { passive: false });

        rail.railSync = syncButtons;
        syncButtons();
        // Images load late and change scrollWidth.
        window.addEventListener('load', syncButtons);
    }

    function initRails(root) {
        (root || document).querySelectorAll('.rail').forEach(initRail);
    }

    // Boot

    window.Store = Store;
    window.UI = UI;
    window.initRails = initRails;

    document.addEventListener('DOMContentLoaded', function () {
        initNav();
        initRails();
    });
}());
