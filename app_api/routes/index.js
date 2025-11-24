const express = require('express');
const router = express.Router();

const tripsCtrl = require('../controllers/trips');

router
  .route('/trips')
  .get(tripsCtrl.tripsList);

module.exports = router;
