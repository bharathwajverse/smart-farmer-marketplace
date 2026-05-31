let farmersList = [];

document.addEventListener('DOMContentLoaded', () => {
  loadFarmers();
  setupEventListeners();
});

async function loadFarmers() {
  try {
    farmersList = await api.get('/farmers');
    renderTable(farmersList);
  } catch (error) {
    console.error('Error loading farmers', error);
  }
}

function renderTable(data) {
  const tbody = document.getElementById('farmersTableBody');
  tbody.innerHTML = '';
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No farmers found.</td></tr>';
    return;
  }
  
  data.forEach(farmer => {
    const date = new Date(farmer.joined_date).toLocaleDateString();
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${farmer.id}</td>
      <td><strong>${farmer.name}</strong></td>
      <td>${farmer.phone}</td>
      <td>${farmer.location}</td>
      <td>${date}</td>
      <td class="actions">
        <button class="action-btn edit" onclick="openEditModal(${farmer.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" onclick="deleteFarmer(${farmer.id})"><i class="fas fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupEventListeners() {
  // Search functionality
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = farmersList.filter(f => 
      f.name.toLowerCase().includes(term) || 
      f.location.toLowerCase().includes(term) ||
      f.phone.includes(term)
    );
    renderTable(filtered);
  });

  // Modal interactions
  const modal = document.getElementById('farmerModal');
  document.getElementById('openAddModalBtn').addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = 'Add Farmer';
    document.getElementById('farmerForm').reset();
    document.getElementById('farmerId').value = '';
    modal.classList.add('active');
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('active'));
  document.getElementById('cancelBtn').addEventListener('click', () => modal.classList.remove('active'));

  // Save functionality
  document.getElementById('saveFarmerBtn').addEventListener('click', async () => {
    const id = document.getElementById('farmerId').value;
    const name = document.getElementById('farmerName').value;
    const phone = document.getElementById('farmerPhone').value;
    const location = document.getElementById('farmerLocation').value;
    
    if (!name || !phone || !location) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      if (id) {
        await api.put(`/farmers/${id}`, { name, phone, location });
      } else {
        await api.post('/farmers', { name, phone, location });
      }
      modal.classList.remove('active');
      loadFarmers();
    } catch (error) {
      alert('Error saving farmer.');
    }
  });
}

function openEditModal(id) {
  const farmer = farmersList.find(f => f.id === id);
  if (!farmer) return;
  
  document.getElementById('modalTitle').textContent = 'Edit Farmer';
  document.getElementById('farmerId').value = farmer.id;
  document.getElementById('farmerName').value = farmer.name;
  document.getElementById('farmerPhone').value = farmer.phone;
  document.getElementById('farmerLocation').value = farmer.location;
  
  document.getElementById('farmerModal').classList.add('active');
}

async function deleteFarmer(id) {
  if (confirm('Are you sure you want to delete this farmer? Associated crops might also be affected.')) {
    try {
      await api.delete(`/farmers/${id}`);
      loadFarmers();
    } catch (error) {
      alert('Error deleting farmer.');
    }
  }
}
