(function () {
  const inner = document.getElementById('c3Inner');
  const form = document.getElementById('contactForm');
  const btn = document.getElementById('cfBtn');
  const label = document.getElementById('cfBtnLabel');
  const note = document.getElementById('formNote');
  const msg = document.getElementById('cf-msg');
  const count = document.getElementById('cfCount');
  const thanks = document.getElementById('cfThanks');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const API_URL = 'http://localhost:8080/api/contact';   // change to the live backend URL when you deploy
  const labelHTML = label.innerHTML;

  msg.addEventListener('input', () => { if (count) count.textContent = msg.value.length + ' / 1000'; });
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.closest('.c3-field')?.classList.remove('invalid');
      el.removeAttribute('aria-invalid');
    });
  });

  function check(el, ok) {
    el.closest('.c3-field').classList.toggle('invalid', !ok);
    if (!ok) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    return ok;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements.name, email = form.elements.email, m = form.elements.message;
    const ok = [
      check(name, name.value.trim().length > 1),
      check(email, emailRe.test(email.value.trim())),
      check(m, m.value.trim().length > 4)
    ];
    note.classList.remove('error');
    if (ok.includes(false)) {
      form.querySelector('[aria-invalid="true"]').focus();
      note.textContent = 'Please fix the highlighted fields.';
      note.classList.add('error');
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    btn.disabled = true; label.textContent = 'Sending…'; note.textContent = '';

    // give up after 20 seconds so the button never stays stuck on "Sending…"
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          organisation: (data.organisation || '').trim(),
          topic: data.topic || '',
          message: data.message.trim(),
          website: ''                    // spam trap, always empty
        })
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || !result.ok) {
        const serverErr = new Error(result.error || 'Request failed');
        serverErr.fromServer = !!result.error;   // true only when the server sent a readable message
        throw serverErr;
      }

      thanks.textContent = 'Thank you, ' + data.name.trim().split(' ')[0] + '.';
      inner.classList.add('sent');
      form.reset(); if (count) count.textContent = '0 / 1000';
    } catch (err) {
      note.textContent = err.fromServer
        ? err.message
        : 'Something went wrong. Please try again or email us directly.';
      note.classList.add('error');
    } finally {
      clearTimeout(timer);
      btn.disabled = false; label.innerHTML = labelHTML;
    }
  });

  document.getElementById('cfAgain').addEventListener('click', () => {
    inner.classList.remove('sent');
    note.textContent = '';
    form.elements.name.focus();
  });
})();