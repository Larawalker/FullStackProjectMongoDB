const path = require('path');
const tripsData = require('../data/trips.json');

function home(req, res) {
  res.render('index', { title: 'Travlr Getaways' });
}

const index = (req, res) => {
  res.render('index', {
    title: 'Home'
  });
};

const about = (req, res) => {
  res.render('about', {
    title: 'About'
  });
};

const contact = (req, res) => {
  res.render('contact', {
    title: 'Contact'
  });
};

// TRIPS LIST (dynamic)
const travelList = (req, res) => {
  res.render('travel', {
    title: 'Available Trips',
    trips: tripsData
  });
};

// OPTIONAL: Trip detail page if your guide asks for it
const travelDetail = (req, res) => {
  const tripCode = req.params.tripCode;
  const trip = tripsData.find(t => t.code === tripCode);

  if (!trip) {
    return res.status(404).render('error', {
      title: 'Trip Not Found',
      message: 'Sorry, that trip does not exist.'
    });
  }

  res.render('trip-detail', {
    title: trip.name,
    trip
  });
};

module.exports = {
  index,
  about,
  contact,
  travelList,
  travelDetail
};

