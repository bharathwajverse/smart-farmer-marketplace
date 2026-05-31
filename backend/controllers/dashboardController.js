const db = require('../config/db');

exports.getStats = (req, res) => {
  try {
    const data = db.readData();
    res.json({
      farmers: data.farmers.length,
      crops: data.crops.length,
      orders: data.orders.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
