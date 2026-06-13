const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// POST /api/auth/login — role bo'yicha kirish
router.post('/login', (req, res) => {
  const { role } = req.body;

  if (!role || !['Administrator', 'Clinician', 'Receptionist'].includes(role)) {
    return res.status(400).json({ error: 'Noto\'g\'ri rol. Administrator, Clinician yoki Receptionist bo\'lishi kerak.' });
  }

  const roleNames = {
    Administrator: 'Admin Karimov',
    Clinician: 'Dr. Anvar',
    Receptionist: 'Gulnora Qabulxona'
  };

  const user = {
    id: `u-${Date.now()}`,
    name: roleNames[role] || `Demo ${role}`,
    role
  };

  // Audit log yozish
  const db = readDB();
  db.auditLog.unshift({
    id: `a-${uuidv4()}`,
    actorName: user.name,
    actorRole: user.role,
    action: 'LOGIN',
    resource: 'System',
    timestamp: new Date().toISOString(),
    details: 'Foydalanuvchi tizimga kirdi'
  });
  writeDB(db);

  res.json({ user });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.json({ message: 'Tizimdan muvaffaqiyatli chiqildi' });
});

module.exports = router;
