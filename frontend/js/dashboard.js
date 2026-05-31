document.addEventListener('DOMContentLoaded', () => {
  fetchDashboardStats();
});

async function fetchDashboardStats() {
  try {
    const stats = await api.get('/dashboard/stats');
    
    // Animate counters
    animateValue('totalFarmers', 0, stats.farmers, 1000);
    animateValue('totalCrops', 0, stats.crops, 1000);
    animateValue('totalOrders', 0, stats.orders, 1000);
    
  } catch (error) {
    console.error('Failed to fetch stats', error);
  }
}

function animateValue(id, start, end, duration) {
  if (start === end) return;
  const obj = document.getElementById(id);
  if (!obj) return;
  
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}
