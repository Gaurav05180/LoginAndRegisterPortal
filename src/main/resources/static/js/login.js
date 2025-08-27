document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'message';

    const fd = new FormData(form);
    const body = new URLSearchParams();
    for (const pair of fd.entries()) body.append(pair[0], pair[1]);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        body: body
      });
      const json = await res.json();

      if (res.ok) {
        // login success
        sessionStorage.setItem('username', fd.get('username'));
        msg.textContent = 'Login successful. Redirecting...';
        msg.classList.add('success');
        location.href = '/dashboard.html';
      } else {
        let text = json && json.message ? json.message : 'Login failed';
        if (text === 'invalid_credentials') text = 'Invalid username or password';
        msg.textContent = text;
        msg.classList.add('error');
      }
    } catch (err) {
      msg.textContent = 'Network error. Try again.';
      msg.classList.add('error');
      console.error(err);
    }
  });
});
