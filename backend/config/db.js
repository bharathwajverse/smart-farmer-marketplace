const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../database/data.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(dbPath)) {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  
  const initialData = {
    admins: [{ id: 1, username: 'admin', password: 'password' }],
    farmers: [],
    crops: [],
    orders: [],
    _auto_increment: { farmers: 1, crops: 1, orders: 1 }
  };
  fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2));
  console.log('✅ Database initialized at data.json (admin / password)');
}

function readData() {
  try {
    return JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  } catch (error) {
    console.error("Error reading database:", error);
    return null;
  }
}

function writeData(data) {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

module.exports = { readData, writeData };
