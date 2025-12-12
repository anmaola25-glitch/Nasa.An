// Simple auth helper (demo only). Exposes window.NASAAuth
// WARNING: Client-side auth is not secure. Use a backend for production.

(function () {
  const STORAGE_KEY = 'nasa_auth_token';
  const USER_KEY = 'nasa_user';

  function login(username, password) {
    // demo credential
    if (username === 'admin' && password === 'password123') {
      const token = btoa(JSON.stringify({ user: username, t: Date.now() }));
      sessionStorage.setItem(STORAGE_KEY, token);
      sessionStorage.setItem(USER_KEY, username);
      return true;
    }
    return false;
  }

  function logout() {
    sessionStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(USER_KEY);
  }

  function isAuthenticated() {
    return !!sessionStorage.getItem(STORAGE_KEY);
  }

  function currentUser() {
    return sessionStorage.getItem(USER_KEY) || null;
  }

  // expose
  window.NASAAuth = { login, logout, isAuthenticated, currentUser };

  // small auto UI helper to toggle Admin link on any page if present
  document.addEventListener('DOMContentLoaded', () => {
    const adminLink = document.getElementById('adminLink');
    const loginLink = document.getElementById('loginLink');
    const logoutBtn = document.getElementById('logoutBtn');

    function updateUI() {
      if (adminLink) adminLink.style.display = isAuthenticated() ? 'inline-block' : 'none';
      if (loginLink) loginLink.style.display = isAuthenticated() ? 'none' : 'inline-block';
      if (logoutBtn) {
        logoutBtn.style.display = isAuthenticated() ? 'inline-block' : 'none';
        logoutBtn.onclick = (e) => { e.preventDefault(); logout(); window.location.href = 'index.html'; };
      }
    }
    updateUI();
  });
})();