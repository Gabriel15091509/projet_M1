const express = require("express");
const router = express.Router();
const voitureController = require("../controllers/voitureController");
const upload = require("../middlewares/upload");
const auth = require("../middlewares/authMiddleware"); // Votre middleware d'authentification

// Appliquer l'authentification à toutes les routes
router.use(auth);

// Routes existantes
router.post("/", voitureController.creerVoiture);
router.get("/miennes", voitureController.listerVoituresProprietaire);
router.get("/:id", voitureController.getVoitureById);
router.put("/:id", voitureController.modifierVoiture);
router.delete("/:id", voitureController.supprimerVoiture);
router.patch("/:id/image", voitureController.changerImageVoiture);

// Nouvelle route pour l'upload d'image
router.post(
  "/upload/image",
  upload.single("image"),
  voitureController.uploadImageVoiture
);

module.exports = router;
