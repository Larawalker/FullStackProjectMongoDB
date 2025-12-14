const mongoose = require('mongoose');
const Trip = mongoose.model('Trip');

// GET all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving trips" });
  }
};

// GET one trip by Mongo _id
const tripsReadOne = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripid).exec();

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// CREATE a new trip
const tripsCreate = async (req, res) => {
  try {
    const trip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    res.status(201).json(trip);

  } catch (err) {
    res.status(400).json({ message: "Trip creation failed", error: err });
  }
};

// UPDATE a trip
const tripsUpdateOne = async (req, res) => {
  try {
    const updated = await Trip.findByIdAndUpdate(
      req.params.tripid,
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { new: true }
    ).exec();

    if (!updated) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.status(200).json(updated);

  } catch (err) {
    res.status(400).json({ message: "Update failed", error: err });
  }
};

// DELETE a trip
const tripsDeleteOne = async (req, res) => {
  try {
    const deleted = await Trip.findByIdAndDelete(req.params.tripid).exec();

    if (!deleted) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.status(204).json(null);

  } catch (err) {
    res.status(400).json({ message: "Delete failed", error: err });
  }
};

module.exports = {
  tripsList,
  tripsReadOne,
  tripsCreate,
  tripsUpdateOne,
  tripsDeleteOne
};


