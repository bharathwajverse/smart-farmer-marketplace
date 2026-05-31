let cropsList = [];
let farmersList = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadFarmers(); // Need farmers for the dropdown
  await loadCrops();
  setupEventListeners();
});

async function loadFarmers() {
  try {
    farmersList = await api.get('/farmers');
    const select = document.getElementById('cropFarmer');
    select.innerHTML = '<option value="">Select Farmer</option>';
    farmersList.forEach(f => {
      const option = document.createElement('option');
      option.value = f.id;
      option.textContent = f.name;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading farmers', error);
  }
}

async function loadCrops() {
  try {
    cropsList = await api.get('/crops');
    renderTable(cropsList);
  } catch (error) {
    console.error('Error loading crops', error);
  }
}

function renderTable(data) {
  const tbody = document.getElementById('cropsTableBody');
  tbody.innerHTML = '';
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No crops found.</td></tr>';
    return;
  }
  
  data.forEach(crop => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${crop.id}</td>
      <td><strong>${crop.name}</strong></td>
      <td><span class="status-badge pending" style="background-color: #e3f2fd; color: #1565c0;">${crop.category}</span></td>
      <td>${crop.farmer_name || 'N/A'}</td>
      <td>$${parseFloat(crop.price_per_kg).toFixed(2)}</td>
      <td>${crop.stock_kg} kg</td>
      <td class="actions">
        <button class="action-btn edit" onclick="openEditModal(${crop.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" onclick="deleteCrop(${crop.id})"><i class="fas fa-trash"></i></button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function setupEventListeners() {
  // Search
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = cropsList.filter(c => 
      c.name.toLowerCase().includes(term) || 
      c.category.toLowerCase().includes(term) ||
      (c.farmer_name && c.farmer_name.toLowerCase().includes(term))
    );
    renderTable(filtered);
  });

  // Modal interactions
  const modal = document.getElementById('cropModal');
  document.getElementById('openAddModalBtn').addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = 'Add Crop';
    document.getElementById('cropForm').reset();
    document.getElementById('cropId').value = '';
    modal.classList.add('active');
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('active'));
  document.getElementById('cancelBtn').addEventListener('click', () => modal.classList.remove('active'));

  // Save functionality
  document.getElementById('saveCropBtn').addEventListener('click', async () => {
    const id = document.getElementById('cropId').value;
    const name = document.getElementById('cropName').value;
    const category = document.getElementById('cropCategory').value;
    const farmer_id = document.getElementById('cropFarmer').value;
    const price_per_kg = document.getElementById('cropPrice').value;
    const stock_kg = document.getElementById('cropStock').value;
    
    if (!name || !category || !farmer_id || !price_per_kg || !stock_kg) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      if (id) {
        await api.put(`/crops/${id}`, { name, category, farmer_id, price_per_kg, stock_kg });
      } else {
        await api.post('/crops', { name, category, farmer_id, price_per_kg, stock_kg });
      }
      modal.classList.remove('active');
      loadCrops();
    } catch (error) {
      alert('Error saving crop.');
    }
  });
}

function openEditModal(id) {
  const crop = cropsList.find(c => c.id === id);
  if (!crop) return;
  
  document.getElementById('modalTitle').textContent = 'Edit Crop';
  document.getElementById('cropId').value = crop.id;
  document.getElementById('cropName').value = crop.name;
  document.getElementById('cropCategory').value = crop.category;
  document.getElementById('cropFarmer').value = crop.farmer_id;
  document.getElementById('cropPrice').value = crop.price_per_kg;
  document.getElementById('cropStock').value = crop.stock_kg;
  
  document.getElementById('cropModal').classList.add('active');
}

async function deleteCrop(id) {
  if (confirm('Are you sure you want to delete this crop?')) {
    try {
      await api.delete(`/crops/${id}`);
      loadCrops();
    } catch (error) {
      alert('Error deleting crop.');
    }
  }
}
