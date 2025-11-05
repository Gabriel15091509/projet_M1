const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Utilisateur = sequelize.define(
  "Utilisateur",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nom: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
    mot_de_passe: { type: DataTypes.STRING(255), allowNull: false },
    role: {
      type: DataTypes.ENUM("etudiant", "proprietaire", "admin"),
      defaultValue: "etudiant",
    },
    date_creation: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    date_modification: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "utilisateurs",
    timestamps: false,
  }
);

module.exports = Utilisateur;
