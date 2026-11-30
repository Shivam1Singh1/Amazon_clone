// home.js - home page: hero carousel, product rails, search results

(function () {
    'use strict';

    var AUTOPLAY_MS = 5000;

    // Hero carousel

    function initHero() {
        var hero = document.querySelector('.hero');
        if (!hero) return;

        var slides = Array.prototype.slice.call(hero.querySelectorAll('.hero-slide'));
        var dotsBox = hero.querySelector('.hero-dots');
        var prev = hero.querySelector('.hero-prev');
        var next = hero.querySelector('.hero-next');
        if (slides.length < 2) return;

        var current = 0;
        var timer = null;
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        var dots = slides.map(function (slide, i) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'hero-dot';
            dot.setAttribute('role', 'tab');
            dot.innerHTML = '<span class="sr-only">Promotion ' + (i + 1) + '</span>';
            dot.addEventListener('click', function () {
                show(i);
                restart();
            });
            dotsBox.appendChild(dot);
            return dot;
        });

        function show(next_) {
            current = (next_ + slides.length) % slides.length;
            slides.forEach(function (slide, i) {
                var active = i === current;
                slide.classList.toggle('is-active', active);
                // Keep off-screen slides out of the tab order.
                slide.querySelectorAll('a').forEach(function (link) {
                    if (active) {
                        link.removeAttribute('tabindex');
                    } else {
                        link.setAttribute('tabindex', '-1');
                    }
                });
            });
            dots.forEach(function (dot, i) {
                dot.setAttribute('aria-current', i === current ? 'true' : 'false');
                dot.setAttribute('aria-selected', i === current ? 'true' : 'false');
            });
        }

        function step(delta) {
            show(current + delta);
        }

        // Hover and focus are state, so an arrow press cannot restart the timer while the pointer rests here
        var hovered = false;
        var focused = false;

        function start() {
            if (reduceMotion || timer || hovered || focused || document.hidden) return;
            timer = setInterval(function () { step(1); }, AUTOPLAY_MS);
        }

        function stop() {
            clearInterval(timer);
            timer = null;
        }

        function restart() {
            stop();
            start();
        }

        prev.addEventListener('click', function () { step(-1); restart(); });
        next.addEventListener('click', function () { step(1); restart(); });

        // Pause while the visitor is reading or interacting.
        hero.addEventListener('mouseenter', function () { hovered = true; stop(); });
        hero.addEventListener('mouseleave', function () { hovered = false; start(); });
        // Only keyboard focus latches the pause; a click would otherwise stop autoplay for good
        hero.addEventListener('focusin', function (evt) {
            if (evt.target.matches && evt.target.matches(':focus-visible')) {
                focused = true;
                stop();
            }
        });
        hero.addEventListener('focusout', function () { focused = false; start(); });
        document.addEventListener('visibilitychange', function () {
            if (document.hidden) { stop(); } else { start(); }
        });

        hero.addEventListener('keydown', function (evt) {
            if (evt.key === 'ArrowLeft') { step(-1); restart(); }
            if (evt.key === 'ArrowRight') { step(1); restart(); }
        });

        // Touch swipe.
        var touchX = null;
        hero.addEventListener('touchstart', function (evt) {
            touchX = evt.changedTouches[0].clientX;
            stop();
        }, { passive: true });
        hero.addEventListener('touchend', function (evt) {
            if (touchX === null) return;
            var delta = evt.changedTouches[0].clientX - touchX;
            if (Math.abs(delta) > 40) step(delta < 0 ? 1 : -1);
            touchX = null;
            start();
        }, { passive: true });

        show(0);
        start();
    }

    // Product rails

    function rankCardMarkup(product) {
        return '' +
            '<a class="rank-card" href="' + window.UI.productHref(product) + '">' +
            '<span class="rank-badge">#' + product.rank + '</span>' +
            '<span class="rank-card-media">' +
            '<img src="' + product.image + '" alt="' + window.UI.escapeHtml(product.alt) +
            '" loading="lazy" decoding="async">' +
            '</span>' +
            '<span class="rank-card-price">' + window.UI.money(product.price) + '</span>' +
            '</a>';
    }

    function fillRails() {
        var bestsellers = document.getElementById('rail-bestsellers');
        if (bestsellers) {
            bestsellers.innerHTML = window.CATALOG.byRail('bestsellers').map(rankCardMarkup).join('');
        }

        var deals = document.getElementById('rail-deals');
        if (deals) {
            deals.innerHTML = window.CATALOG.byRail('deals').map(function (product) {
                return window.UI.cardMarkup(product, { deal: true });
            }).join('');
        }
    }

    // Search results

    function renderSearch() {
        var query = window.UI.param('q');
        var category = window.UI.param('c');
        if (!query && (!category || category === 'All')) return;

        var section = document.getElementById('search-results');
        var grid = document.getElementById('search-grid');
        var title = document.getElementById('search-results-title');
        var count = document.getElementById('search-results-count');
        var browse = document.getElementById('browse');

        var matches = window.CATALOG.search(query, category);
        var label = query ? '"' + query + '"' : category;

        title.textContent = 'Results for ' + label;
        section.hidden = false;
        browse.hidden = true;

        if (!matches.length) {
            count.textContent = '';
            grid.innerHTML = '<div class="search-empty">' +
                '<h3>No results for ' + window.UI.escapeHtml(label) + '</h3>' +
                '<p>Try a different spelling or a broader term &mdash; ' +
                '<a href="index.html">browse the storefront</a> instead.</p>' +
                '</div>';
            document.title = 'Amazon.com: ' + label;
            return;
        }

        count.textContent = matches.length + (matches.length === 1 ? ' result' : ' results') +
            (category && category !== 'All' ? ' in ' + category : '');
        grid.innerHTML = matches.map(function (product) {
            return window.UI.cardMarkup(product, { deal: product.rail === 'deals' });
        }).join('');
        document.title = 'Amazon.com: ' + label;
    }

    document.addEventListener('DOMContentLoaded', function () {
        initHero();
        fillRails();
        renderSearch();
        // Rails are populated after the shared boot ran, so measure again.
        window.initRails();
    });
}());
