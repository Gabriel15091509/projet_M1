const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const VoitureModel = require("./voiture");
const UtilisateurModel = require("./utilisateur");

const Trajet = sequelize.define(
  "Trajet",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_voiture: { type: DataTypes.INTEGER, allowNull: false },
    id_proprietaire: { type: DataTypes.INTEGER, allowNull: false },
    titre: { type: DataTypes.STRING(150) },
    lieu_depart: { type: DataTypes.STRING(255) },
    lieu_arrivee: { type: DataTypes.STRING(255) },
    date_trajet: { type: DataTypes.DATE },
    prix: { type: DataTypes.DECIMAL(8, 2) },
    places_disponibles: { type: DataTypes.INTEGER },
    statut: {
      type: DataTypes.ENUM("ouvert", "ferme", "annule"),
      defaultValue: "ouvert",
    },
    date_creation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    date_modification: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "trajets",
    timestamps: false,
  }
);

Trajet.belongsTo(VoitureModel, { foreignKey: "id_voiture", as: "voiture" });
VoitureModel.hasMany(Trajet, { foreignKey: "id_voiture" });

Trajet.belongsTo(UtilisateurModel, {
  foreignKey: "id_proprietaire",
  as: "proprietaire",
});
UtilisateurModel.hasMany(Trajet, { foreignKey: "id_proprietaire" });

module.exports = Trajet;
