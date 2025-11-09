const trips = require('../data/trips.json');

const home = (req, res) => {
  res.render('index', { title: 'Travlr Getaways' });
};

const listTravel = (req, res) => {
  const cat = req.query.cat || 'Beaches';
  const byCat = trips.filter(t => t.category === cat);
  res.render('travel/list', {
    title: 'Travel',
    activeCategory: cat,
    categories: ['Beaches', 'Cruises', 'Mountains'],
    trips: byCat
  });
};

module.exports = { home, listTravel };

