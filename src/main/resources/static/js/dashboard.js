document.addEventListener('DOMContentLoaded', function () {
  const username = sessionStorage.getItem('username');
  if (!username) {
    // not logged in -> go to login
    location.href = '/login.html';
    return;
  }

  document.getElementById('welcome').textContent = `Welcome, ${username}!`;
  document.getElementById('userinfo').textContent = `You are logged in as ${username}.`;

  document.getElementById('logoutBtn').addEventListener('click', function () {
    sessionStorage.removeItem('username');
    location.href = '/login.html';
  });
});
