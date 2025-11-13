const express = require('express');
const router = express.Router();
const ctrlTravel = require('../controllers/travel');

// Home page
router.get('/', ctrlTravel.index);

// About
router.get('/about', ctrlTravel.about);

// Contact
router.get('/contact', ctrlTravel.contact);

// Trips list
router.get('/travel', ctrlTravel.travelList);

// Optional: Trip detail route
router.get('/travel/:tripCode', ctrlTravel.travelDetail);

module.exports = router;
