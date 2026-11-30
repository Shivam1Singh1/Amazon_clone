// auth.js - validation for the sign-in and sign-up forms (no backend to authenticate against)

(function () {
    'use strict';

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE = /^\+?[0-9][0-9\s-]{7,14}$/;

    var RULES = {
        name: function (value) {
            if (!value) return 'Enter your name.';
            if (value.length < 2) return 'Enter a name of at least 2 characters.';
            return '';
        },
        identifier: function (value) {
            if (!value) return 'Enter your email or mobile phone number.';
            if (EMAIL.test(value) || PHONE.test(value)) return '';
            return 'Enter a valid email address or mobile phone number.';
        },
        password: function (value) {
            if (!value) return 'Enter your password.';
            if (value.length < 8) return 'Passwords must be at least 8 characters.';
            return '';
        }
    };

    function setError(input, message) {
        var box = document.getElementById(input.id + '-error');
        if (box) {
            box.textContent = message;
            box.classList.toggle('is-visible', Boolean(message));
        }
        // The hint and the error say the same thing - show only one.
        var hint = document.getElementById(input.id + '-hint');
        if (hint) hint.hidden = Boolean(message);

        input.setAttribute('aria-invalid', message ? 'true' : 'false');
        return !message;
    }

    function validate(input) {
        var rule = RULES[input.name];
        if (!rule) return true;
        return setError(input, rule(input.value.trim()));
    }

    document.addEventListener('DOMContentLoaded', function () {
        var form = document.getElementById('auth-form');
        if (!form) return;

        var inputs = Array.prototype.slice.call(form.querySelectorAll('input'));
        var attempted = false;

        // Flag nothing before the first submit: a late error reflows the form and the click misses Continue
        inputs.forEach(function (input) {
            function revalidate() {
                if (attempted) validate(input);
            }
            input.addEventListener('blur', revalidate);
            input.addEventListener('input', revalidate);
        });

        form.addEventListener('submit', function (evt) {
            evt.preventDefault();
            attempted = true;

            var firstInvalid = null;
            inputs.forEach(function (input) {
                if (!validate(input) && !firstInvalid) firstInvalid = input;
            });

            if (firstInvalid) {
                firstInvalid.focus();
                return;
            }

            var button = form.querySelector('button[type="submit"]');
            var isSignUp = Boolean(form.querySelector('input[name="name"]'));
            button.disabled = true;
            button.textContent = isSignUp ? 'Account created ✓' : 'Signed in ✓';
            setTimeout(function () {
                window.location.href = 'index.html';
            }, 700);
        });
    });
}());
