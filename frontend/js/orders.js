let ordersList = [];
let cropsList = [];

document.addEventListener('DOMContentLoaded', async () => {
  await loadCrops(); // Need crops for the dropdown
  await loadOrders();
  setupEventListeners();
});

async function loadCrops() {
  try {
    cropsList = await api.get('/crops');
    const select = document.getElementById('orderCrop');
    select.innerHTML = '<option value="">Select Crop</option>';
    cropsList.forEach(c => {
      const option = document.createElement('option');
      option.value = c.id;
      option.textContent = `${c.name} ($${c.price_per_kg}/kg)`;
      option.dataset.price = c.price_per_kg;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading crops', error);
  }
}

async function loadOrders() {
  try {
    ordersList = await api.get('/orders');
    renderTable(ordersList);
  } catch (error) {
    console.error('Error loading orders', error);
  }
}

function renderTable(data) {
  const tbody = document.getElementById('ordersTableBody');
  tbody.innerHTML = '';
  
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;">No orders found.</td></tr>';
    return;
  }
  
  data.forEach(order => {
    const date = new Date(order.order_date).toLocaleDateString();
    const statusClass = order.status === 'Completed' ? 'completed' : 'pending';
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${order.id}</td>
      <td><strong>${order.customer_name}</strong></td>
      <td>${order.crop_name || 'N/A'}</td>
      <td>${order.quantity_kg}</td>
      <td>$${parseFloat(order.total_price).toFixed(2)}</td>
      <td><span class="status-badge ${statusClass}">${order.status}</span></td>
      <td>${date}</td>
      <td class="actions">
        <button class="action-btn edit" onclick="openEditModal(${order.id})"><i class="fas fa-edit"></i></button>
        <button class="action-btn delete" onclick="deleteOrder(${order.id})"><i class="fas fa-trash"></i></button>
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
    const filtered = ordersList.filter(o => 
      o.customer_name.toLowerCase().includes(term) || 
      (o.crop_name && o.crop_name.toLowerCase().includes(term)) ||
      o.status.toLowerCase().includes(term)
    );
    renderTable(filtered);
  });

  // Auto-calculate price
  const quantityInput = document.getElementById('orderQuantity');
  const cropSelect = document.getElementById('orderCrop');
  const totalInput = document.getElementById('orderTotal');

  const calculateTotal = () => {
    if (cropSelect.selectedIndex > 0 && quantityInput.value) {
      const price = parseFloat(cropSelect.options[cropSelect.selectedIndex].dataset.price);
      const qty = parseFloat(quantityInput.value);
      totalInput.value = (price * qty).toFixed(2);
    }
  };

  quantityInput.addEventListener('input', calculateTotal);
  cropSelect.addEventListener('change', calculateTotal);

  // Modal interactions
  const modal = document.getElementById('orderModal');
  document.getElementById('openAddModalBtn').addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = 'Add Order';
    document.getElementById('orderForm').reset();
    document.getElementById('orderId').value = '';
    document.getElementById('statusGroup').style.display = 'none';
    modal.classList.add('active');
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => modal.classList.remove('active'));
  document.getElementById('cancelBtn').addEventListener('click', () => modal.classList.remove('active'));

  // Save functionality
  document.getElementById('saveOrderBtn').addEventListener('click', async () => {
    const id = document.getElementById('orderId').value;
    const customer_name = document.getElementById('orderCustomer').value;
    const crop_id = document.getElementById('orderCrop').value;
    const quantity_kg = document.getElementById('orderQuantity').value;
    const total_price = document.getElementById('orderTotal').value;
    const status = document.getElementById('orderStatus').value || 'Pending';
    
    if (!customer_name || !crop_id || !quantity_kg || !total_price) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      if (id) {
        await api.put(`/orders/${id}`, { customer_name, crop_id, quantity_kg, total_price, status });
      } else {
        await api.post('/orders', { customer_name, crop_id, quantity_kg, total_price, status });
      }
      modal.classList.remove('active');
      loadOrders();
    } catch (error) {
      alert('Error saving order.');
    }
  });
}

function openEditModal(id) {
  const order = ordersList.find(o => o.id === id);
  if (!order) return;
  
  document.getElementById('modalTitle').textContent = 'Edit Order';
  document.getElementById('orderId').value = order.id;
  document.getElementById('orderCustomer').value = order.customer_name;
  document.getElementById('orderCrop').value = order.crop_id;
  document.getElementById('orderQuantity').value = order.quantity_kg;
  document.getElementById('orderTotal').value = order.total_price;
  
  document.getElementById('orderStatus').value = order.status;
  document.getElementById('statusGroup').style.display = 'block';
  
  document.getElementById('orderModal').classList.add('active');
}

async function deleteOrder(id) {
  if (confirm('Are you sure you want to delete this order?')) {
    try {
      await api.delete(`/orders/${id}`);
      loadOrders();
    } catch (error) {
      alert('Error deleting order.');
    }
  }
}
