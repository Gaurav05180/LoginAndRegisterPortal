document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('registerForm');
  const msg = document.getElementById('msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'message';

    const fd = new FormData(form);
    // send as application/x-www-form-urlencoded
    const body = new URLSearchParams();
    for (const pair of fd.entries()) body.append(pair[0], pair[1]);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        body: body
      });
      const json = await res.json();

      if (res.ok) {
        // success
        sessionStorage.setItem('username', fd.get('username'));
        // optional: show brief success, then redirect
        msg.textContent = 'Registered successfully. Redirecting...';
        msg.classList.add('success');
        // redirect to dashboard
        location.href = '/dashboard.html';
      } else {
        // show server message in friendly form
        let text = json && json.message ? json.message : 'Registration failed';
        if (text === 'username_taken') text = 'Username already taken';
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
