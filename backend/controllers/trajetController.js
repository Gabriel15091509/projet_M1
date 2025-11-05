const { Trajet, Voiture, Reservation, sequelize } = require("../models");

exports.creerTrajet = async (req, res) => {
  try {
    console.log("aton eeee");
    const {
      id_voiture = 6,
      titre,
      lieu_depart,
      lieu_arrivee,
      date_trajet,
      prix,
      places_disponibles,
    } = req.body;
    
    // vérifier que la voiture appartient bien à l'utilisateur
    const voiture = await Voiture.findByPk(6);
    if (!voiture) return console.log("*********************no,");
    if (voiture.id_proprietaire !== req.utilisateur.id)
      return res.status(403).json({ error: "Non propriétaire de la voiture" });
    const trajet = await Trajet.create({
      id_voiture,
      id_proprietaire: req.utilisateur.id,
      titre,
      lieu_depart,
      lieu_arrivee,
      date_trajet,
      prix,
      places_disponibles,
    });
    res.json(trajet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listerTrajets = async (req, res) => {
  try {
    console.log("********************* début listerTrajets");
    const trajets = await Trajet.findAll({
      include: [
        { model: Voiture, as: "voiture" }, // si tu as défini 'voiture' comme alias (ok)
        { model: Reservation }, // IMPORTANT : ne pas mettre as si l'association n'a pas d'as
      ],
    });
    console.log(trajets)
    return res.json(trajets);
  } catch (err) {
    console.error("Erreur listerTrajets :", err); // affiche l'erreur réelle
    return res.status(500).json({ error: err.message });
  }
};

exports.detailsTrajet = async (req, res) => {
  try {
    console.log("itooooooooooooooooooo")
    const { id } = req.params;
    const trajet = await Trajet.findByPk(id, {
      include: [
        { model: Voiture, as: "voiture" },
        { model: Reservation },
      ],
    });
    if (!trajet) return res.status(404).json({ error: "Trajet introuvable" });
    console.log(trajet)
    return res.json(trajet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.modifierTrajet = async (req, res) => {
  try {
    const { id } = req.params;
    const trajet = await Trajet.findByPk(id);
    if (!trajet) return res.status(404).json({ error: "Trajet introuvable" });
    if (trajet.id_proprietaire !== req.utilisateur.id)
      return res.status(403).json({ error: "Accès interdit" });
    await trajet.update(req.body);
    res.json(trajet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.annulerTrajet = async (req, res) => {
  try {
    const { id } = req.params;
    const trajet = await Trajet.findByPk(id);
    if (!trajet) return res.status(404).json({ error: "Trajet introuvable" });
    if (trajet.id_proprietaire !== req.utilisateur.id)
      return res.status(403).json({ error: "Accès interdit" });
    await trajet.update({ statut: "annule" });
    res.json({ message: "Trajet annulé" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
