const express = require("express");
const router = express.Router();
const authCtrl = require("../controllers/authController");

router.post("/inscription", authCtrl.inscription);
router.post("/connexion", authCtrl.connexion);

module.exports = router;
