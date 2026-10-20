const express = require('express');
const router = express.Router();

// Return status OK and the time
router.get('/status', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Return a version number
router.get('/version', (req, res) => {
    res.json({ version: '1.0.0-demo', environment: process.env.NODE_ENV || 'development' });
});

// Return a dumb message
router.get('/message', (req, res) => {
    res.json({ message: 'System domain: separate router demo' });
});

module.exports = router;