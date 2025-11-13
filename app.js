const path = require('path');
const express = require('express');
const morgan = require('morgan');
const { engine } = require('express-handlebars');
const hbs = require('hbs');

const app = express();

app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'layout',
  helpers: {
    eq: (a, b) => a === b,
    formatCurrency: v => `$${Number(v).toFixed(2)}`,
    formatDate: d => new Date(d).toLocaleDateString()
  }
}));
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

// ROUTES
const indexRouter = require('./app_server/routes/index');
app.use('/', indexRouter);

module.exports = app;

// 404 fallback
app.use((req, res) => res.status(404).render('404', { title: 'Not Found' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Travlr running at http://localhost:${PORT}`));


