const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../pages/home.html'));
});

router.get('/values', (req, res) => {
  res.sendFile(path.join(__dirname, '../pages/values.html'));
});

router.get('/skills', (req, res) => {
  res.sendFile(path.join(__dirname, '../pages/skills.html'));
});

router.get('/projects', (req, res) => {
  res.sendFile(path.join(__dirname, '../pages/projects.html'));
});
  
router.get('/contant', (req, res) => {
  res.sendFile(path.join(__dirname, '../pages/contant.html')); 
});

// Ruta para capturar cualquier otra petición no definida (404)
router.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../pages/404.html'));
});

module.exports = router;
