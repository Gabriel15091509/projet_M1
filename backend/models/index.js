const sequelize = require("../config/database");

const Utilisateur = require("./utilisateur");
const Voiture = require("./voiture");
const Trajet = require("./trajet");
const Reservation = require("./reservation");

module.exports = { sequelize, Utilisateur, Voiture, Trajet, Reservation };
