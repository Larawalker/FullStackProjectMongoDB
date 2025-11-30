const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const routesApi = require('./routes/index');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Connect MongoDB FIRST
mongoose.connect('mongodb://localhost/travlr', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});



// API routes
app.use('/api', routesApi);

module.exports = app;


