const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const utilisateurCtrl = require("../controllers/utilisateurController");

router.get("/me", auth, utilisateurCtrl.profil);
// route admin - lister tous
router.get("/", auth, utilisateurCtrl.listeUtilisateurs);
router.get("/:id", utilisateurCtrl.utilisateurParId);

module.exports = router;
