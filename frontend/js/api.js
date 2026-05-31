const API_BASE_URL = '/api';

// Simple API wrapper
const api = {
  get: async (endpoint) => {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error('API GET Error:', error);
      throw error;
    }
  },
  post: async (endpoint, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      console.error('API POST Error:', error);
      throw error;
    }
  },
  put: async (endpoint, data) => {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      console.error('API PUT Error:', error);
      throw error;
    }
  },
  delete: async (endpoint) => {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'DELETE',
      });
      return await response.json();
    } catch (error) {
      console.error('API DELETE Error:', error);
      throw error;
    }
  }
};

// Check authentication
function checkAuth() {
  const isAuthenticated = localStorage.getItem('farmer_admin_auth');
  const isLoginPage = window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/');
  
  if (!isAuthenticated && !isLoginPage) {
    window.location.href = 'index.html';
  } else if (isAuthenticated && isLoginPage) {
    window.location.href = 'dashboard.html';
  }
}

function logout() {
  localStorage.removeItem('farmer_admin_auth');
  window.location.href = 'index.html';
}

// Run auth check on load
checkAuth();
