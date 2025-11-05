const { Voiture } = require("../models");
const fs = require("fs");
const path = require("path");

exports.creerVoiture = async (req, res) => {
  try {
    const { marque, modele, nombre_places, immatriculation } = req.body;

    // Récupérer le chemin de l'image depuis le body ou null si non fourni
    const imagevoiture = req.body.imagevoiture || null;

    const voiture = await Voiture.create({
      id_proprietaire: req.utilisateur.id,
      marque,
      modele,
      nombre_places,
      immatriculation,
      imagevoiture, // Peut être null ou le chemin de l'image
    });

    res.json(voiture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.listerVoituresProprietaire = async (req, res) => {
  try {
    const voitures = await Voiture.findAll({
      where: { id_proprietaire: req.utilisateur.id },
    });
    return res.json(voitures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.modifierVoiture = async (req, res) => {
  try {
    const { id } = req.params;
    const voiture = await Voiture.findByPk(id);

    if (!voiture) {
      return res.status(404).json({ error: "Voiture introuvable" });
    }

    if (voiture.id_proprietaire !== req.utilisateur.id) {
      return res.status(403).json({ error: "Non propriétaire" });
    }

    // Mise à jour avec gestion de l'image
    const { imagevoiture, ...autresChamps } = req.body;
    const donneesMiseAJour = { ...autresChamps };

    // Si une nouvelle image est fournie, supprimer l'ancienne image si elle existe
    if (imagevoiture !== undefined && imagevoiture !== voiture.imagevoiture) {
      // Supprimer l'ancienne image du serveur si elle existe
      if (voiture.imagevoiture) {
        await supprimerImage(voiture.imagevoiture);
      }
      donneesMiseAJour.imagevoiture = imagevoiture;
    }

    await voiture.update(donneesMiseAJour);
    res.json(voiture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.supprimerVoiture = async (req, res) => {
  try {
    const { id } = req.params;
    const voiture = await Voiture.findByPk(id);

    if (!voiture) {
      return res.status(404).json({ error: "Voiture introuvable" });
    }

    if (voiture.id_proprietaire !== req.utilisateur.id) {
      return res.status(403).json({ error: "Non propriétaire" });
    }

    // Supprimer l'image associée si elle existe
    if (voiture.imagevoiture) {
      await supprimerImage(voiture.imagevoiture);
    }

    await voiture.destroy();
    res.json({ message: "Voiture supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getVoitureById = async (req, res) => {
  try {
    const { id } = req.params;
    const voiture = await Voiture.findByPk(id);

    if (!voiture) {
      return res.status(404).json({ error: "Voiture introuvable" });
    }

    if (voiture.id_proprietaire !== req.utilisateur.id) {
      return res.status(403).json({ error: "Non propriétaire" });
    }

    res.json(voiture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.changerImageVoiture = async (req, res) => {
  try {
    const { id } = req.params;
    const { imagevoiture } = req.body;

    const voiture = await Voiture.findByPk(id);

    if (!voiture) {
      return res.status(404).json({ error: "Voiture introuvable" });
    }

    if (voiture.id_proprietaire !== req.utilisateur.id) {
      return res.status(403).json({ error: "Non propriétaire" });
    }

    // Supprimer l'ancienne image si elle existe
    if (voiture.imagevoiture) {
      await supprimerImage(voiture.imagevoiture);
    }

    await voiture.update({ imagevoiture });
    res.json(voiture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Fonction utilitaire pour supprimer une image du serveur
async function supprimerImage(imagePath) {
  try {
    // Ne supprimer que les images dans le dossier uploads
    if (imagePath && imagePath.startsWith("/uploads/voitures/")) {
      const fullPath = path.join(__dirname, "..", imagePath);

      // Vérifier si le fichier existe avant de le supprimer
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
        console.log(`Image supprimée: ${fullPath}`);
      }
    }
  } catch (error) {
    console.error("Erreur lors de la suppression de l'image:", error);
    // Ne pas throw l'erreur pour ne pas bloquer l'opération principale
  }
}

// Nouvelle méthode pour gérer l'upload d'image
exports.uploadImageVoiture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Aucun fichier uploadé" });
    }

    // Le chemin du fichier qui sera stocké en base
    const filePath = `/uploads/voitures/${req.file.filename}`;

    res.json({
      success: true,
      filePath: filePath,
      message: "Image uploadée avec succès",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
