const express = require('express');
const router = express.Router();
const ctrlTrips = require('../controllers/trips');
const ctrlAuth = require('../controllers/auth');
const { requireAuth } = require('../middleware/auth'); 

router.post('/login', ctrlAuth.login);
router.post('/register', ctrlAuth.register);
// READ all trips
router.get('/trips', ctrlTrips.tripsList);

// READ one trip by Mongo _id
router.get('/trips/:tripid', ctrlTrips.tripsReadOne);

// CREATE a new trip
router.post('/trips', ctrlTrips.tripsCreate);

// UPDATE an existing trip
router.put('/trips/:tripid', ctrlTrips.tripsUpdateOne);

// DELETE a trip
router.delete('/trips/:tripid', ctrlTrips.tripsDeleteOne);




router
  .route('/trips')
  .get(ctrlTrips.tripsList)
  .post(ctrlTrips.tripsCreate);

router
  .route('/trips/:tripCode')
  .get(ctrlTrips.tripsFindByCode)
  .put(ctrlTrips.tripsUpdate)
  .delete(ctrlTrips.tripsDelete);

  
module.exports = router;