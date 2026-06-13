const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// GET /api/doctors — barcha shifokorlar
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.doctors);
});

// GET /api/doctors/:id — bitta shifokor
router.get('/:id', (req, res) => {
  const db = readDB();
  const doctor = db.doctors.find(d => d.id === req.params.id);
  if (!doctor) {
    return res.status(404).json({ error: 'Shifokor topilmadi' });
  }
  res.json(doctor);
});

// POST /api/doctors — yangi shifokor qo'shish
router.post('/', (req, res) => {
  const db = readDB();
  const newDoctor = {
    id: `d-${uuidv4().slice(0, 7)}`,
    fullName: req.body.fullName,
    specialty: req.body.specialty,
    department: req.body.department,
    contactDetails: req.body.contactDetails,
    availability: req.body.availability
  };
  db.doctors.push(newDoctor);

  // Audit log
  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Administrator',
      action: 'CREATE',
      resource: 'Doctor',
      resourceId: newDoctor.id,
      timestamp: new Date().toISOString(),
      details: `Yangi shifokor qo'shildi: ${newDoctor.fullName}`
    });
  }

  writeDB(db);
  res.status(201).json(newDoctor);
});

// PUT /api/doctors/:id — shifokorni tahrirlash
router.put('/:id', (req, res) => {
  const db = readDB();
  const index = db.doctors.findIndex(d => d.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Shifokor topilmadi' });
  }

  db.doctors[index] = { ...db.doctors[index], ...req.body, id: req.params.id };

  // Audit log
  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Administrator',
      action: 'UPDATE',
      resource: 'Doctor',
      resourceId: req.params.id,
      timestamp: new Date().toISOString(),
      details: `Shifokor tahrirlandi: ${db.doctors[index].fullName}`
    });
    delete db.doctors[index]._actor;
  }

  writeDB(db);
  res.json(db.doctors[index]);
});

// DELETE /api/doctors/:id — shifokorni o'chirish
router.delete('/:id', (req, res) => {
  const db = readDB();
  const doctor = db.doctors.find(d => d.id === req.params.id);
  if (!doctor) {
    return res.status(404).json({ error: 'Shifokor topilmadi' });
  }

  db.doctors = db.doctors.filter(d => d.id !== req.params.id);

  // Audit log
  const actorName = req.query.actorName || 'Noma\'lum';
  const actorRole = req.query.actorRole || 'Administrator';
  db.auditLog.unshift({
    id: `a-${uuidv4()}`,
    actorName,
    actorRole,
    action: 'DELETE',
    resource: 'Doctor',
    resourceId: req.params.id,
    timestamp: new Date().toISOString(),
    details: `Shifokor o'chirildi: ${doctor.fullName}`
  });

  writeDB(db);
  res.json({ message: 'Shifokor o\'chirildi' });
});

module.exports = router;
