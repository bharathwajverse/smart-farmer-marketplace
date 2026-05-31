const db = require('../config/db');

exports.getAllOrders = (req, res) => {
  try {
    const data = db.readData();
    const orders = data.orders.map(o => {
      const crop = data.crops.find(c => c.id === o.crop_id);
      return { ...o, crop_name: crop ? crop.name : null };
    });
    res.json(orders.sort((a, b) => b.id - a.id));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addOrder = (req, res) => {
  const { crop_id, customer_name, quantity_kg, total_price, status } = req.body;
  try {
    const data = db.readData();
    const id = data._auto_increment.orders++;
    const newOrder = { 
      id, 
      crop_id: parseInt(crop_id), 
      customer_name, 
      quantity_kg: parseFloat(quantity_kg), 
      total_price: parseFloat(total_price), 
      status: status || 'Pending',
      order_date: new Date().toISOString()
    };
    
    data.orders.push(newOrder);
    db.writeData(data);
    
    res.json(newOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateOrder = (req, res) => {
  const id = parseInt(req.params.id);
  const { crop_id, customer_name, quantity_kg, total_price, status } = req.body;
  try {
    const data = db.readData();
    const index = data.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      data.orders[index] = { 
        ...data.orders[index], 
        crop_id: parseInt(crop_id), 
        customer_name, 
        quantity_kg: parseFloat(quantity_kg), 
        total_price: parseFloat(total_price), 
        status 
      };
      db.writeData(data);
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteOrder = (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const data = db.readData();
    data.orders = data.orders.filter(o => o.id !== id);
    db.writeData(data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
