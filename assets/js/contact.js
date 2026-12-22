/* Contact form: checks the fields, then sends to Netlify Forms without leaving the page.
   On hosts without form handling (e.g. Vercel) it opens a pre-filled email instead. */
BA.chrome('contact');
(() => {
  const form = document.getElementById('form'), sent = document.getElementById('sent');
  const msg = form.elements['message'], chars = document.getElementById('chars');
  msg.addEventListener('input', () => (chars.textContent = `${msg.value.length} characters`));
  const setErr = (k, t) => (form.querySelector(`[data-for="${k}"]`).textContent = t);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.elements['name'].value.trim(), email = form.elements['email'].value.trim();
    let ok = true;
    setErr('name', name ? '' : (ok = false, 'Please add your name.'));
    setErr('email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : (ok = false, 'Please enter a valid email.'));
    setErr('message', msg.value.trim().length >= 10 ? '' : (ok = false, 'A few more words, please.'));
    if (!ok) return;
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() });
      if (!res.ok) throw new Error(res.status);
      document.getElementById('sent-title').textContent = `Message sent. Thank you, ${name.split(' ')[0]}.`;
      document.getElementById('sent-sub').textContent = `I’ll reply to ${email} soon.`;
      form.hidden = true; sent.hidden = false;
    } catch (err) {
      const topic = (form.querySelector('input[name="topic"]:checked') || {}).value || 'Hello';
      const body = `${msg.value.trim()}\n\n— ${name} (${email})`;
      location.href = `mailto:bernardaopare@gmail.com?subject=${encodeURIComponent('Portfolio: ' + topic)}&body=${encodeURIComponent(body)}`;
    }
  });
  document.getElementById('again').onclick = () => { form.reset(); chars.textContent = '0 characters'; sent.hidden = true; form.hidden = false; };
})();
