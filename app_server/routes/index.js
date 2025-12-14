const express = require('express');
const router = express.Router();

const travelCtrl = require('../controllers/travel');

// Home page
router.get('/', travelCtrl.index);

// About page
router.get('/about', travelCtrl.about);

// Contact page
router.get('/contact', travelCtrl.contact);

// Trips list page (HBS)
router.get('/travel', travelCtrl.travelList);

module.exports = router;

router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsCreate);

router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdate)
  .delete(ctrlTrips.tripsDelete);
