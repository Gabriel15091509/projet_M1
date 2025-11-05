const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Utilisateur = require("./utilisateur");

const Voiture = sequelize.define(
  "Voiture",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_proprietaire: { type: DataTypes.INTEGER, allowNull: false },
    marque: { type: DataTypes.STRING(100) },
    modele: { type: DataTypes.STRING(100) },
    nombre_places: { type: DataTypes.INTEGER, allowNull: false },
    immatriculation: { type: DataTypes.STRING(50) },
    imagevoiture: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    date_creation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    date_modification: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "voitures",
    timestamps: false,
  }
);

// Associations
Voiture.belongsTo(Utilisateur, {
  foreignKey: "id_proprietaire",
  as: "proprietaire",
});
Utilisateur.hasMany(Voiture, { foreignKey: "id_proprietaire" });

module.exports = Voiture;
