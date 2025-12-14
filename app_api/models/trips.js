const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  length: { type: Number, required: true },
  start: { type: Date, required: true },
  resort: { type: String, required: true },
  perPerson: { type: Number, required: true },
  image: String,
  description: String
});

mongoose.model('Trip', tripSchema);

// CREATE
const tripsCreate = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json({ message: "Error creating trip", err });
  }
};

// UPDATE
const tripsUpdate = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      req.body,
      { new: true }
    );
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.status(200).json(trip);
  } catch (err) {
    res.status(400).json({ message: "Error updating trip", err });
  }
};

// DELETE
const tripsDelete = async (req, res) => {
  try {
    const result = await Trip.findOneAndDelete({ code: req.params.tripCode });
    if (!result) return res.status(404).json({ message: "Trip not found" });
    res.status(204).json(null);
  } catch (err) {
    res.status(500).json({ message: "Error deleting trip", err });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsCreate,
  tripsUpdate,
  tripsDelete
};
