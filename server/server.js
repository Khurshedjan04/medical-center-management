const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const doctorsRoutes = require('./routes/doctors');
const patientsRoutes = require('./routes/patients');
const diagnosesRoutes = require('./routes/diagnoses');
const referralsRoutes = require('./routes/referrals');
const auditRoutes = require('./routes/audit');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString('uz-UZ')}] ${req.method} ${req.url}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/patients', patientsRoutes);
app.use('/api/diagnoses', diagnosesRoutes);
app.use('/api/referrals', referralsRoutes);
app.use('/api/audit', auditRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'CareTrack server ishlayapti' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Server xatosi:', err.stack);
  res.status(500).json({ error: 'Ichki server xatosi' });
});

app.listen(PORT, () => {
  console.log(`\n🏥 CareTrack Backend Server`);
  console.log(`   Port: ${PORT}`);
  console.log(`   URL:  http://localhost:${PORT}`);
  console.log(`   API:  http://localhost:${PORT}/api\n`);
});
