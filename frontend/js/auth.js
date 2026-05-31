document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const submitBtn = loginForm.querySelector('button[type="submit"]');
      
      try {
        submitBtn.textContent = 'Logging in...';
        submitBtn.disabled = true;
        
        const response = await api.post('/auth/login', { username, password });
        
        if (response.success) {
          localStorage.setItem('farmer_admin_auth', 'true');
          window.location.href = 'dashboard.html';
        } else {
          loginError.textContent = response.message || 'Invalid credentials';
          loginError.style.display = 'block';
        }
      } catch (error) {
        loginError.textContent = 'Connection error. Please try again.';
        loginError.style.display = 'block';
      } finally {
        submitBtn.textContent = 'Login';
        submitBtn.disabled = false;
      }
    });
  }
});
