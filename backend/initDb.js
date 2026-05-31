const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Create connection without specifying database first, so we can create it
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  multipleStatements: true
});

connection.connect((err) => {
  if (err) {
    console.error('Could not connect to MySQL. Ensure MySQL is running and credentials in backend/.env are correct.');
    console.error(err.message);
    process.exit(1);
  }
  console.log('Connected to MySQL. Initializing database...');
  
  const schemaPath = path.join(__dirname, '../database/schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf8');

  connection.query(schema, (err, results) => {
    if (err) {
      console.error('Error initializing database:', err.message);
    } else {
      console.log('Database initialized successfully.');
    }
    connection.end();
  });
});
