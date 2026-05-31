const db = require('../config/db');

exports.getAllCrops = (req, res) => {
  try {
    const data = db.readData();
    const crops = data.crops.map(c => {
      const farmer = data.farmers.find(f => f.id === c.farmer_id);
      return { ...c, farmer_name: farmer ? farmer.name : null };
    });
    res.json(crops.sort((a, b) => b.id - a.id));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addCrop = (req, res) => {
  const { farmer_id, name, category, price_per_kg, stock_kg } = req.body;
  try {
    const data = db.readData();
    const id = data._auto_increment.crops++;
    const newCrop = { id, farmer_id: parseInt(farmer_id), name, category, price_per_kg: parseFloat(price_per_kg), stock_kg: parseFloat(stock_kg) };
    
    data.crops.push(newCrop);
    db.writeData(data);
    
    res.json(newCrop);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateCrop = (req, res) => {
  const id = parseInt(req.params.id);
  const { farmer_id, name, category, price_per_kg, stock_kg } = req.body;
  try {
    const data = db.readData();
    const index = data.crops.findIndex(c => c.id === id);
    if (index !== -1) {
      data.crops[index] = { ...data.crops[index], farmer_id: parseInt(farmer_id), name, category, price_per_kg: parseFloat(price_per_kg), stock_kg: parseFloat(stock_kg) };
      db.writeData(data);
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteCrop = (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const data = db.readData();
    data.crops = data.crops.filter(c => c.id !== id);
    
    // Nullify deleted crops in orders
    data.orders = data.orders.map(o => o.crop_id === id ? { ...o, crop_id: null } : o);
    
    db.writeData(data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
