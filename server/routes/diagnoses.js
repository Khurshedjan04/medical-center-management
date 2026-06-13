const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../db');
const { v4: uuidv4 } = require('uuid');

// GET /api/diagnoses — barcha tashxislar
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.diagnoses);
});

// POST /api/diagnoses — yangi tashxis qo'yish
router.post('/', (req, res) => {
  const db = readDB();
  const newDiagnosis = {
    id: `diag-${uuidv4().slice(0, 7)}`,
    patientId: req.body.patientId,
    icdCode: req.body.icdCode,
    title: req.body.title,
    description: req.body.description,
    severity: req.body.severity,
    diagnosisDate: req.body.diagnosisDate || new Date().toISOString().split('T')[0],
    doctorId: req.body.doctorId
  };
  db.diagnoses.push(newDiagnosis);

  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Clinician',
      action: 'CREATE',
      resource: 'Diagnosis',
      resourceId: newDiagnosis.id,
      timestamp: new Date().toISOString(),
      details: `Yangi tashxis qo'yildi: ${newDiagnosis.title}`
    });
  }

  writeDB(db);
  res.status(201).json(newDiagnosis);
});

// PUT /api/diagnoses/:id — tashxisni tahrirlash
router.put('/:id', (req, res) => {
  const db = readDB();
  const index = db.diagnoses.findIndex(d => d.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Tashxis topilmadi' });
  }

  db.diagnoses[index] = { ...db.diagnoses[index], ...req.body, id: req.params.id };

  if (req.body._actor) {
    db.auditLog.unshift({
      id: `a-${uuidv4()}`,
      actorName: req.body._actor.name || 'Noma\'lum',
      actorRole: req.body._actor.role || 'Clinician',
      action: 'UPDATE',
      resource: 'Diagnosis',
      resourceId: req.params.id,
      timestamp: new Date().toISOString(),
      details: `Tashxis tahrirlandi: ${db.diagnoses[index].title}`
    });
    delete db.diagnoses[index]._actor;
  }

  writeDB(db);
  res.json(db.diagnoses[index]);
});

// DELETE /api/diagnoses/:id — tashxisni o'chirish
router.delete('/:id', (req, res) => {
  const db = readDB();
  const diagnosis = db.diagnoses.find(d => d.id === req.params.id);
  if (!diagnosis) {
    return res.status(404).json({ error: 'Tashxis topilmadi' });
  }

  db.diagnoses = db.diagnoses.filter(d => d.id !== req.params.id);

  const actorName = req.query.actorName || 'Noma\'lum';
  const actorRole = req.query.actorRole || 'Administrator';
  db.auditLog.unshift({
    id: `a-${uuidv4()}`,
    actorName,
    actorRole,
    action: 'DELETE',
    resource: 'Diagnosis',
    resourceId: req.params.id,
    timestamp: new Date().toISOString(),
    details: `Tashxis o'chirildi: ${diagnosis.title}`
  });

  writeDB(db);
  res.json({ message: 'Tashxis o\'chirildi' });
});

module.exports = router;
