(function () {
  'use strict';

  var toggle = document.querySelector('[data-nav-toggle]');
  var menu = document.querySelector('[data-nav-menu]');

  if (!toggle || !menu) {
    return;
  }

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);

    if (open) {
      var first = menu.querySelector('a[href], button:not([disabled])');
      if (first) {
        first.focus();
      }
    }
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  toggle.addEventListener('click', function () {
    setOpen(!isOpen());
    if (isOpen() === false) {
      toggle.focus();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (!isOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      setOpen(false);
      toggle.focus();
      return;
    }

    if (event.key === 'Tab') {
      var focusables = menu.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) {
        return;
      }

      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var active = document.activeElement;

      if (event.shiftKey && (active === first || !menu.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !menu.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setOpen(false);
    });
  });

  var header = document.querySelector('[data-site-header]');
  if (header) {
    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 4);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();

(function () {
  'use strict';

  var form = document.querySelector('[data-waitlist-form]');
  if (!form) {
    return;
  }

  var nameInput = document.getElementById('waitlist-name');
  var emailInput = document.getElementById('waitlist-email');
  var consentInput = document.getElementById('waitlist-consent');
  var nameError = document.getElementById('waitlist-name-error');
  var emailError = document.getElementById('waitlist-email-error');
  var consentError = document.getElementById('waitlist-consent-error');
  var formError = document.getElementById('waitlist-form-error');
  var submitBtn = form.querySelector('[data-waitlist-submit]');
  var successPanel = document.getElementById('waitlist-success');

  if (
    !nameInput || !emailInput || !consentInput ||
    !nameError || !emailError || !consentError ||
    !formError || !submitBtn || !successPanel
  ) {
    return;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var SUBMIT_LABEL = submitBtn.textContent;

  function setFieldError(input, messageEl, message) {
    input.setAttribute('aria-invalid', 'true');
    messageEl.textContent = message;
    messageEl.hidden = false;
  }

  function clearFieldError(input, messageEl) {
    input.removeAttribute('aria-invalid');
    messageEl.textContent = '';
    messageEl.hidden = true;
  }

  function setFormError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearFormError() {
    formError.textContent = '';
    formError.hidden = true;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearFormError();

    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var invalid = [];

    if (name.length === 0 && email.length === 0) {
      setFormError('Please enter your name and email to join the waitlist.');
      invalid.push(nameInput);
    } else {
      if (name.length < 2) {
        setFieldError(nameInput, nameError, 'Please enter your name — at least 2 characters.');
        invalid.push(nameInput);
      } else {
        clearFieldError(nameInput, nameError);
      }

      if (email.length === 0) {
        setFieldError(emailInput, emailError, 'Please enter your email address.');
        invalid.push(emailInput);
      } else if (!EMAIL_RE.test(email)) {
        setFieldError(emailInput, emailError, "That email address doesn't look right — please check it.");
        invalid.push(emailInput);
      } else {
        clearFieldError(emailInput, emailError);
      }
    }

    if (!consentInput.checked) {
      setFieldError(consentInput, consentError, "Please tick the box — we'll only email you about early access.");
      invalid.push(consentInput);
    } else {
      clearFieldError(consentInput, consentError);
    }

    if (invalid.length > 0) {
      invalid[0].focus();
      return;
    }

    form.setAttribute('aria-busy', 'true');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining\u2026';

    window.setTimeout(function () {
      form.removeAttribute('aria-busy');
      submitBtn.disabled = false;
      submitBtn.textContent = SUBMIT_LABEL;
      form.reset();
      clearFieldError(nameInput, nameError);
      clearFieldError(emailInput, emailError);
      clearFieldError(consentInput, consentError);
      clearFormError();
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
    }, 900);
  });

  [nameInput, emailInput].forEach(function (input) {
    var messageEl = input === nameInput ? nameError : emailError;
    input.addEventListener('input', function () {
      clearFieldError(input, messageEl);
      clearFormError();
    });
  });

  consentInput.addEventListener('change', function () {
    clearFieldError(consentInput, consentError);
  });
})();
