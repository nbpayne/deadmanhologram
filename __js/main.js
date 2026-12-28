// Contact (Formspree) and newsletter (Kit) forms: submit via fetch so the visitor stays on the page.
// Without JS they still work as a normal POST (the provider shows its own thank-you page or redirect).
// Optional data-success / data-invalid attributes override the status messages.
function initAjaxForm(form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('[type="submit"]');
  const successMessage = form.dataset.success || 'Thanks, your message has been sent.';
  const invalidMessage = form.dataset.invalid || 'Please fill in your name, a valid email and a message.';

  const showStatus = (message, kind) => {
    status.textContent = message;
    status.className = 'form-status is-' + kind;
    status.hidden = false;
  };

  form.addEventListener('submit', async(event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      showStatus(invalidMessage, 'error');
      return;
    }

    button.disabled = true;
    showStatus('Sending…', 'pending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (!data.status || data.status === 'success')) {
        form.reset();
        form.classList.remove('was-validated');
        showStatus(successMessage, 'success');
      } else {
        const detail = data.errors ? [].concat(data.errors).map((e) => e.message || e).join(' ') : '';
        showStatus(('Sorry, that didn\'t go through. ' + detail).trim(), 'error');
      }
    } catch {
      showStatus('Sorry, there was a network problem. Please try again.', 'error');
    } finally {
      button.disabled = false;
    }
  });
}

document.querySelectorAll('form[data-ajax-form]').forEach(initAjaxForm);

// Newsletter page: show a thank-you notice after Kit's no-JS redirect (?subscribed=1).
const subscribedNotice = document.querySelector('[data-subscribed-notice]');
if (subscribedNotice && new URLSearchParams(window.location.search).has('subscribed')) {
  subscribedNotice.hidden = false;
}
