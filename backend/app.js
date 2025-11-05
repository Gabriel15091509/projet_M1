const express = require("express");
const cors = require("cors");
const path = require('path');
require("dotenv").config();

const { sequelize } = require("./models");

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/utilisateurs", require("./routes/utilisateurs"));
app.use("/api/voitures", require("./routes/voitures"));
app.use("/api/trajets", require("./routes/trajets"));
app.use("/api/reservations", require("./routes/reservations"));
app.use('/uploads', express.static('uploads'));
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connexion à la base OK");
    // Attention: en prod utilisez migrations. ici on sync pour le dev.
    await sequelize.sync({ force: false });
    app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
  } catch (err) {
    console.error("Impossible de démarrer le serveur :", err);
  }
})();
