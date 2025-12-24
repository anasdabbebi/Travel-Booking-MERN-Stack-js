const Hotel = require("../models/Hotel");

const buildHotelFilters = (query) => {
  const filter = {};
  const { city, checkIn, checkOut, guests, type, maxPrice } = query;

  if (city) {
    filter.city = { $regex: new RegExp(city, "i") };
  }
  if (type) {
    filter.type = type.toLowerCase();
  }
  if (guests) {
    filter.maxGuests = { $gte: Number(guests) };
  }
  if (maxPrice) {
    filter.price = { $lte: Number(maxPrice) };
  }
  if (checkIn) {
    filter.availableFrom = { $lte: new Date(checkIn) };
  }
  if (checkOut) {
    filter.availableTo = { ...(filter.availableTo || {}), $gte: new Date(checkOut) };
  }

  return filter;
};

const sanitizeHotelPayload = (body) => {
  const allowedFields = [
    "title",
    "city",
    "address",
    "type",
    "maxGuests",
    "price",
    "currency",
    "availableFrom",
    "availableTo",
    "imageUrl",
    "description",
  ];

  return allowedFields.reduce((acc, field) => {
    if (body[field] !== undefined && body[field] !== "") {
      acc[field] = body[field];
    }
    return acc;
  }, {});
};

const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find(buildHotelFilters(req.query)).sort({ price: 1, createdAt: -1 });
    return res.json(hotels);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la récupération des hébergements" });
  }
};

const createHotel = async (req, res) => {
  try {
    const payload = sanitizeHotelPayload(req.body);

    if (!payload.title || !payload.city || !payload.type || !payload.maxGuests || !payload.price) {
      return res.status(400).json({ message: "Champs hébergement manquants" });
    }

    const hotel = await Hotel.create(payload);
    return res.status(201).json(hotel);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la création de l'hébergement" });
  }
};

const updateHotel = async (req, res) => {
  try {
    const payload = sanitizeHotelPayload(req.body);
    const updatedHotel = await Hotel.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedHotel) {
      return res.status(404).json({ message: "Hébergement introuvable" });
    }

    return res.json(updatedHotel);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la mise à jour de l'hébergement" });
  }
};

const deleteHotel = async (req, res) => {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(req.params.id);
    if (!deletedHotel) {
      return res.status(404).json({ message: "Hébergement introuvable" });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la suppression de l'hébergement" });
  }
};

module.exports = { getHotels, createHotel, updateHotel, deleteHotel };
