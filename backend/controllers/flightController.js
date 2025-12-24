const Flight = require("../models/Flight");

const buildFlightFilters = (query) => {
  const filter = {};
  const { from, to, departureDate, returnDate, company, type } = query;

  if (from) {
    filter.from = { $regex: new RegExp(from, "i") };
  }
  if (to) {
    filter.to = { $regex: new RegExp(to, "i") };
  }
  if (company) {
    filter.company = { $regex: new RegExp(company, "i") };
  }
  if (type) {
    filter.type = type.toLowerCase();
  }

  const buildDateRange = (value) => {
    const dayStart = new Date(value);
    const dayEnd = new Date(value);
    dayEnd.setDate(dayEnd.getDate() + 1);
    return { $gte: dayStart, $lt: dayEnd };
  };

  if (departureDate) {
    filter.departureDate = buildDateRange(departureDate);
  }
  if (returnDate) {
    filter.returnDate = buildDateRange(returnDate);
  }

  return filter;
};

const sanitizeFlightPayload = (body) => {
  const allowedFields = [
    "from",
    "to",
    "departureDate",
    "returnDate",
    "company",
    "type",
    "duration",
    "price",
    "currency",
    "imageUrl",
  ];

  return allowedFields.reduce((acc, field) => {
    if (body[field] !== undefined && body[field] !== "") {
      acc[field] = body[field];
    }
    return acc;
  }, {});
};

const getFlights = async (req, res) => {
  try {
    const flights = await Flight.find(buildFlightFilters(req.query)).sort({ createdAt: -1 });
    return res.json(flights);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la récupération des vols" });
  }
};

const createFlight = async (req, res) => {
  try {
    const payload = sanitizeFlightPayload(req.body);

    if (!payload.from || !payload.to || !payload.company || !payload.departureDate || !payload.price) {
      return res.status(400).json({ message: "Champs vol manquants" });
    }

    const flight = await Flight.create(payload);
    return res.status(201).json(flight);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la création du vol" });
  }
};

const updateFlight = async (req, res) => {
  try {
    const payload = sanitizeFlightPayload(req.body);
    const updatedFlight = await Flight.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedFlight) {
      return res.status(404).json({ message: "Vol introuvable" });
    }

    return res.json(updatedFlight);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la mise à jour du vol" });
  }
};

const deleteFlight = async (req, res) => {
  try {
    const deletedFlight = await Flight.findByIdAndDelete(req.params.id);
    if (!deletedFlight) {
      return res.status(404).json({ message: "Vol introuvable" });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la suppression du vol" });
  }
};

module.exports = { getFlights, createFlight, updateFlight, deleteFlight };
