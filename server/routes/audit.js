const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// GET /api/audit — barcha audit yozuvlari
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.auditLog);
});

// POST /api/audit — yangi audit yozuvi qo'shish
router.post('/', (req, res) => {
  const db = readDB();
  const newEntry = {
    id: `a-${uuidv4()}`,
    actorName: req.body.actorName || 'Noma\'lum',
    actorRole: req.body.actorRole || 'Administrator',
    action: req.body.action || 'CREATE',
    resource: req.body.resource || 'System',
    resourceId: req.body.resourceId,
    timestamp: new Date().toISOString(),
    details: req.body.details || ''
  };
  db.auditLog.unshift(newEntry);
  writeDB(db);
  res.status(201).json(newEntry);
});

module.exports = router;
