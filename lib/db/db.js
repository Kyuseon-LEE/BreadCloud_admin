const mysql = require('mysql2');
const path = require('path');
const dotenv = require('dotenv');

let envPath;

if (process.env.NODE_ENV === 'prod') {
  envPath = path.resolve(__dirname, '../../config/.env.prod');

} else if (process.env.NODE_ENV === 'local') {
  envPath = path.resolve(__dirname, '../../config/.env.local');

} else if (process.env.NODE_ENV === 'dev') {
  envPath = path.resolve(__dirname, '../../config/.env.dev');

} else {
  throw new Error(`NODE_ENV 설정이 필요합니다`);
}

dotenv.config({ path: envPath });

let db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
});

db.connect(err => {
  if (err) {
    console.error('DB CONNECTION ERROR', err);
    return;
  }
  console.log('DB Connected');
});

module.exports = db;