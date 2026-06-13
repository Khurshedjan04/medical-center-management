const express = require('express');
const router = express.Router();
const { readDB } = require('../db');

// GET /api/dashboard/stats — boshqaruv paneli statistikasi
router.get('/stats', (req, res) => {
  const db = readDB();

  const stats = {
    totalPatients: db.patients.length,
    totalDoctors: db.doctors.length,
    totalDiagnoses: db.diagnoses.length,
    pendingReferrals: db.referrals.filter(r => r.status === 'Pending').length,
    recentActivity: db.auditLog.slice(0, 5)
  };

  res.json(stats);
});

module.exports = router;
