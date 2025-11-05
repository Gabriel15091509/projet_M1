const { Utilisateur } = require("../models");

// ✅ Profil de l’utilisateur connecté
exports.profil = async (req, res) => {
  console.log("iciiiii")
  const u = req.utilisateur;
  res.json({ id: u.id, nom: u.nom, email: u.email, role: u.role });
};

// ✅ Liste de tous les utilisateurs
exports.listeUtilisateurs = async (req, res) => {
  try {
    const users = await Utilisateur.findAll({
      attributes: [
        "id",
        "nom",
        "email",
        "role",
        "date_creation",
        "date_modification",
      ],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Recherche par ID
exports.utilisateurParId = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Utilisateur.findByPk(id, {
      attributes: [
        "id",
        "nom",
        "email",
        "role",
        "date_creation",
        "date_modification",
      ],
    });

    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
