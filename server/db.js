const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data.json');

function readDB() {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Ma\'lumotlar bazasini o\'qishda xatolik:', err.message);
    // Return empty structure if file doesn't exist
    return {
      users: [],
      doctors: [],
      patients: [],
      diagnoses: [],
      referrals: [],
      auditLog: []
    };
  }
}

function writeDB(data) {
  try {
    const tempPath = DB_PATH + '.tmp';
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempPath, DB_PATH);
  } catch (err) {
    console.error('Ma\'lumotlar bazasiga yozishda xatolik:', err.message);
    throw err;
  }
}

module.exports = { readDB, writeDB };
