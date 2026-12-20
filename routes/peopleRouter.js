const express = require('express');
const router = express.Router();
const { getNames, getMeanAge } = require('../db/database.js'); // Only loading needed functions

// Root route path to called just using the mount path
router.get('/names', async (req, res) => {
  try {
    const result =  await getNames(); 
    res.json(result);                
  } catch (err) {                   
    res.status(500).send(err.message);       
  }
})

// Return the mean of all ages in the names table using route path
router.get('/ages/mean', async (req, res) => {
    try {
    const result =  await getMeanAge(); 
    res.json({ meanAge: result });                
  } catch (err) {                   
    res.status(500).send(err.message);       
  }
});

// Return a message just for the sake of adding another route path
router.get('/message', (req, res) => {
    res.json({ message: 'Names domain: separate router demo' });
});

module.exports = router;