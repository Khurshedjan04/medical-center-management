const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// GET /api/patients — barcha bemorlar (qidiruv bilan)
router.get('/', (req, res) => {
  const db = readDB();
  let patients = db.patients;

  if (req.query.search) {
    const search = req.query.search.toLowerCase();
    patients = patients.filter(p =>
      p.fullName.toLowerCase().includes(search) ||
      p.phoneNumber.includes(search)
    );
  }

  res.json(patients);
});

// GET /api/patients/:id — bitta bemor
router.get('/:id', (req, res) => {
  const db = readDB();
  const patient = db.patients.find(p => p.id === req.params.id);
  if (!patient) {
    return res.status(404).json({ error: 'Bemor topilmadi' });
  }
  res.json(patient);
});

// POST /api/patients — yangi bemor ro'yxatga olish
router.post('/', (req, res) => {
  const db = readDB();
  const newPatient = {
    id: `p-${uuidv4().slice(0, 7)}`,
    fullName: req.body.fullName,
    age: parseInt(req.body.age),
    gender: req.body.gender,
    phoneNumber: req.body.phoneNumber,
    address: req.body.address,
    assignedDoctorId: req.body.assignedDoctorId,
    registrationDate: new Date().toISOString(),
    emergencyContact: {
      name: req.body.emergencyContact?.name || '',
      relationship: req.body.emergencyContact?.relationship || '',
      phone: req.body.emergencyContact?.phone || ''
    }
  };
  db.patients.push(newPatient);

  // Audit log
  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Receptionist',
      action: 'CREATE',
      resource: 'Patient',
      resourceId: newPatient.id,
      timestamp: new Date().toISOString(),
      details: `Yangi bemor ro'yxatga olindi: ${newPatient.fullName}`
    });
  }

  writeDB(db);
  res.status(201).json(newPatient);
});

// PUT /api/patients/:id — bemorni tahrirlash
router.put('/:id', (req, res) => {
  const db = readDB();
  const index = db.patients.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Bemor topilmadi' });
  }

  db.patients[index] = { ...db.patients[index], ...req.body, id: req.params.id };

  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Administrator',
      action: 'UPDATE',
      resource: 'Patient',
      resourceId: req.params.id,
      timestamp: new Date().toISOString(),
      details: `Bemor tahrirlandi: ${db.patients[index].fullName}`
    });
    delete db.patients[index]._actor;
  }

  writeDB(db);
  res.json(db.patients[index]);
});

// DELETE /api/patients/:id — bemorni o'chirish
router.delete('/:id', (req, res) => {
  const db = readDB();
  const patient = db.patients.find(p => p.id === req.params.id);
  if (!patient) {
    return res.status(404).json({ error: 'Bemor topilmadi' });
  }

  db.patients = db.patients.filter(p => p.id !== req.params.id);

  const actorName = req.query.actorName || 'Noma\'lum';
  const actorRole = req.query.actorRole || 'Administrator';
  db.auditLog.unshift({
    id: `a-${uuidv4()}`,
    actorName,
    actorRole,
    action: 'DELETE',
    resource: 'Patient',
    resourceId: req.params.id,
    timestamp: new Date().toISOString(),
    details: `Bemor o'chirildi: ${patient.fullName}`
  });

  writeDB(db);
  res.json({ message: 'Bemor o\'chirildi' });
});

module.exports = router;
