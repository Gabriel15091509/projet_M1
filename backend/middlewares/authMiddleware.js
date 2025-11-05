const jwt = require("jsonwebtoken");
const { Utilisateur } = require("../models");
require("dotenv").config();

module.exports = async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "Token manquant" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await Utilisateur.findByPk(payload.id);
    if (!user)
      return res.status(401).json({ error: "Utilisateur introuvable" });
    req.utilisateur = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token invalide" });
  }
};
