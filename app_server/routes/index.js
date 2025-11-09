const express = require('express');
const router = express.Router();
const travelerCtrl = require('../controllers/traveler');

router.get('/', travelerCtrl.home);
router.get('/travel', travelerCtrl.listTravel);

module.exports = router;
