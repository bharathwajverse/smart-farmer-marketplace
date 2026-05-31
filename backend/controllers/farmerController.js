const db = require('../config/db');

exports.getAllFarmers = (req, res) => {
  try {
    const data = db.readData();
    // Return sorted by id DESC
    res.json([...data.farmers].sort((a, b) => b.id - a.id));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addFarmer = (req, res) => {
  const { name, phone, location } = req.body;
  try {
    const data = db.readData();
    const id = data._auto_increment.farmers++;
    const newFarmer = { id, name, phone, location, joined_date: new Date().toISOString() };
    
    data.farmers.push(newFarmer);
    db.writeData(data);
    
    res.json(newFarmer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateFarmer = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, phone, location } = req.body;
  try {
    const data = db.readData();
    const index = data.farmers.findIndex(f => f.id === id);
    if (index !== -1) {
      data.farmers[index] = { ...data.farmers[index], name, phone, location };
      db.writeData(data);
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteFarmer = (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const data = db.readData();
    data.farmers = data.farmers.filter(f => f.id !== id);
    
    // Also delete associated crops and orders to simulate foreign key cascade/set null
    data.crops = data.crops.map(c => c.farmer_id === id ? { ...c, farmer_id: null } : c);
    
    db.writeData(data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
