const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const TrajetModel = require("./trajet");
const UtilisateurModel = require("./utilisateur");

const Reservation = sequelize.define(
  "Reservation",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_trajet: { type: DataTypes.INTEGER, allowNull: false },
    id_etudiant: { type: DataTypes.INTEGER, allowNull: false },
    nombre_places_demandees: { type: DataTypes.INTEGER, defaultValue: 1 },
    statut: {
      type: DataTypes.ENUM("en_attente", "acceptee", "refusee", "annulee"),
      defaultValue: "en_attente",
    },
    date_creation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    date_modification: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "reservations",
    timestamps: false,
  }
);

Reservation.belongsTo(TrajetModel, { foreignKey: "id_trajet", as: "trajet" });
TrajetModel.hasMany(Reservation, { foreignKey: "id_trajet" });

Reservation.belongsTo(UtilisateurModel, {
  foreignKey: "id_etudiant",
  as: "etudiant",
});
UtilisateurModel.hasMany(Reservation, { foreignKey: "id_etudiant" });

module.exports = Reservation;
