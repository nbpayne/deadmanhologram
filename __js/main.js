// Contact form: submit to Formspree via fetch so the visitor stays on the page.
// Without JS the form still works as a normal POST (Formspree shows its own thank-you page).
function initAjaxForm(form) {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('[type="submit"]');

  const showStatus = (message, kind) => {
    status.textContent = message;
    status.className = 'form-status is-' + kind;
    status.hidden = false;
  };

  form.addEventListener('submit', async(event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      showStatus('Please fill in your name, a valid email and a message.', 'error');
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

      if (response.ok) {
        form.reset();
        form.classList.remove('was-validated');
        showStatus('Thanks, your message has been sent.', 'success');
      } else {
        const data = await response.json().catch(() => ({}));
        const detail = data.errors ? data.errors.map((e) => e.message).join(' ') : '';
        showStatus(('Sorry, your message could not be sent. ' + detail).trim(), 'error');
      }
    } catch {
      showStatus('Sorry, there was a network problem. Please try again.', 'error');
    } finally {
      button.disabled = false;
    }
  });
}

document.querySelectorAll('form[data-ajax-form]').forEach(initAjaxForm);
