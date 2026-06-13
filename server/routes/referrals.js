const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// GET /api/referrals — barcha yo'llamalar
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.referrals);
});

// POST /api/referrals — yangi yo'llama yaratish
router.post('/', (req, res) => {
  const db = readDB();
  const newReferral = {
    id: `ref-${uuidv4().slice(0, 7)}`,
    patientId: req.body.patientId,
    fromDoctorId: req.body.fromDoctorId,
    toDepartment: req.body.toDepartment,
    toDoctorId: req.body.toDoctorId || null,
    reason: req.body.reason,
    status: 'Pending',
    date: req.body.date || new Date().toISOString().split('T')[0]
  };
  db.referrals.push(newReferral);

  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Clinician',
      action: 'CREATE',
      resource: 'Referral',
      resourceId: newReferral.id,
      timestamp: new Date().toISOString(),
      details: `Yangi yo'llama yaratildi: ${newReferral.toDepartment} bo'limiga`
    });
  }

  writeDB(db);
  res.status(201).json(newReferral);
});

// PUT /api/referrals/:id — yo'llamani tahrirlash
router.put('/:id', (req, res) => {
  const db = readDB();
  const index = db.referrals.findIndex(r => r.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Yo\'llama topilmadi' });
  }

  db.referrals[index] = { ...db.referrals[index], ...req.body, id: req.params.id };

  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Administrator',
      action: 'UPDATE',
      resource: 'Referral',
      resourceId: req.params.id,
      timestamp: new Date().toISOString(),
      details: `Yo'llama tahrirlandi: holat — ${db.referrals[index].status}`
    });
    delete db.referrals[index]._actor;
  }

  writeDB(db);
  res.json(db.referrals[index]);
});

// DELETE /api/referrals/:id — yo'llamani o'chirish
router.delete('/:id', (req, res) => {
  const db = readDB();
  const referral = db.referrals.find(r => r.id === req.params.id);
  if (!referral) {
    return res.status(404).json({ error: 'Yo\'llama topilmadi' });
  }

  db.referrals = db.referrals.filter(r => r.id !== req.params.id);

  const actorName = req.query.actorName || 'Noma\'lum';
  const actorRole = req.query.actorRole || 'Administrator';
  db.auditLog.unshift({
    id: `a-${uuidv4()}`,
    actorName,
    actorRole,
    action: 'DELETE',
    resource: 'Referral',
    resourceId: req.params.id,
    timestamp: new Date().toISOString(),
    details: `Yo'llama o'chirildi`
  });

  writeDB(db);
  res.json({ message: 'Yo\'llama o\'chirildi' });
});

module.exports = router;
