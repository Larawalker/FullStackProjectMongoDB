const axios = require('axios');

const apiUrl = 'http://localhost:3000/api/trips';

const travelList = async (req, res) => {
  try {
    const response = await axios.get(apiUrl);
    res.render('travel/list', {
      trips: response.data,
      title: 'Available Trips'
    });
  } catch (error) {
    res.render('travel/list', {
      trips: [],
      title: 'Available Trips',
      error: 'Error fetching trips'
    });
  }
};

const index = (req, res) => {
  res.render('index', { title: 'Home' });
};

const about = (req, res) => {
  res.render('about', { title: 'About' });
};

const contact = (req, res) => {
  res.render('contact', { title: 'Contact' });
};

module.exports = {
  travelList,
  index,
  about,
  contact
};

