const db = require('../config/db');

exports.login = (req, res) => {
  const { username, password } = req.body;
  try {
    const data = db.readData();
    const user = data.admins.find(a => a.username === username && a.password === password);
    
    if (user) {
      res.json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
