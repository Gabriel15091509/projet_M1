const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const trajetCtrl = require("../controllers/trajetController");

router.get("/", trajetCtrl.listerTrajets);
router.get("/:id", trajetCtrl.detailsTrajet);
router.post("/", auth, trajetCtrl.creerTrajet);
router.put("/:id", auth, trajetCtrl.modifierTrajet);
router.put("/:id/annuler", auth, trajetCtrl.annulerTrajet);

module.exports = router;
