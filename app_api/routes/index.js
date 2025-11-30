const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');

// READ all trips
router.get('/trips', ctrlTrips.tripsList);

// READ a single trip by code
router.get('/trips/:tripCode', ctrlTrips.tripsFindByCode);

module.exports = router;

