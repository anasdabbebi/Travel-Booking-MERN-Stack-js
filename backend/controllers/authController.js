const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

const resolveRole = async (requestedRole, adminCode) => {
  if (requestedRole !== "admin") {
    return "user";
  }

  const accessCode = process.env.ADMIN_ACCESS_CODE;
  if (!accessCode) {
    console.warn("ADMIN_ACCESS_CODE non défini, création d'admins désactivée");
    return "user";
  }

  if (adminCode && adminCode === accessCode) {
    return "admin";
  }

  return "user";
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role = "user", adminCode } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Un compte existe déjà avec cet email" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const normalizedRole = await resolveRole(role, adminCode);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: normalizedRole,
    });

    return res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur lors de l'inscription" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Identifiants invalides" });
    }

    return res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur lors de la connexion" });
  }
};

const getProfile = async (req, res) => {
  return res.json(req.user);
};

module.exports = { registerUser, loginUser, getProfile };
