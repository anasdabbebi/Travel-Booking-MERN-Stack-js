const Transfer = require("../models/Transfer");

const buildTransferFilters = (query) => {
  const filter = {};
  const { city, date, time, size, seats, type } = query;

  if (city) {
    filter.city = { $regex: new RegExp(city, "i") };
  }
  if (size) {
    filter.size = size.toLowerCase();
  }
  if (seats) {
    filter.seats = { $gte: Number(seats) };
  }
  if (type) {
    filter.type = type.toLowerCase();
  }
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    filter.date = { $gte: start, $lt: end };
  }
  if (time) {
    filter.time = { $regex: new RegExp(`^${time}`) };
  }

  return filter;
};

const sanitizeTransferPayload = (body) => {
  const allowedFields = [
    "title",
    "city",
    "from",
    "to",
    "date",
    "time",
    "size",
    "seats",
    "type",
    "price",
    "currency",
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

const getTransfers = async (req, res) => {
  try {
    const transfers = await Transfer.find(buildTransferFilters(req.query)).sort({ price: 1, createdAt: -1 });
    return res.json(transfers);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la récupération des transferts" });
  }
};

const createTransfer = async (req, res) => {
  try {
    const payload = sanitizeTransferPayload(req.body);

    if (!payload.title || !payload.city || !payload.type || !payload.price || !payload.seats) {
      return res.status(400).json({ message: "Champs transfert manquants" });
    }

    const transfer = await Transfer.create(payload);
    return res.status(201).json(transfer);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la création du transfert" });
  }
};

const updateTransfer = async (req, res) => {
  try {
    const payload = sanitizeTransferPayload(req.body);
    const updatedTransfer = await Transfer.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updatedTransfer) {
      return res.status(404).json({ message: "Transfert introuvable" });
    }

    return res.json(updatedTransfer);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la mise à jour du transfert" });
  }
};

const deleteTransfer = async (req, res) => {
  try {
    const deletedTransfer = await Transfer.findByIdAndDelete(req.params.id);
    if (!deletedTransfer) {
      return res.status(404).json({ message: "Transfert introuvable" });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la suppression du transfert" });
  }
};

module.exports = { getTransfers, createTransfer, updateTransfer, deleteTransfer };
