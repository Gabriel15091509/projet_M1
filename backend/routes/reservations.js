const express = require("express");
const router = express.Router();
const auth = require("../middlewares/authMiddleware");
const reservationCtrl = require("../controllers/reservationController");

router.post("/", auth, reservationCtrl.demanderReservation);
router.put("/:id", auth, reservationCtrl.mettreAJourReservation); // accepter/refuser
router.get("/", auth, reservationCtrl.listerReservationsPourUtilisateur);

module.exports = router;
