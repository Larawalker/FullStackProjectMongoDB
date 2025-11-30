const express = require('express');
const path = require('path');
const morgan = require('morgan');
const { engine } = require('express-handlebars');
const hbs = require('hbs');

// Initialize app FIRST
const app = express();

// Connect to MongoDB + load models
require('./app_api/models/db');

// Handlebars setup
app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'layout',
  layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
  helpers: {
    eq: (a, b) => a === b,
    formatCurrency: v => `$${Number(v).toFixed(2)}`,
    formatDate: d => new Date(d).toLocaleDateString()
  }
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));
hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(morgan('dev'));

const apiRouter = require('./app_api/routes/index.js');
app.use('/api', apiRouter);


// Server-side rendered routes
const indexRouter = require('./app_server/routes/index');
app.use('/', indexRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Not Found' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Travlr running at http://localhost:${PORT}`);
});

module.exports = app;




