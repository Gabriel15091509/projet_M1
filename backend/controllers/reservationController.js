const { Reservation, Trajet } = require("../models");
const { sequelize } = require("../models");

exports.demanderReservation = async (req, res) => {
  try {
    const { id_trajet, nombre_places_demandees } = req.body;
    console.log("aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", id_trajet)
    const trajet = await Trajet.findByPk(id_trajet);
    if (!trajet || trajet.statut !== "ouvert")
      return res.status(400).json({ error: "Trajet non disponible" });
    // créer réservation en attente
    console.log("ititoooo ee");
    const reservation = await Reservation.create({
      id_trajet,
      id_etudiant: req.utilisateur.id,
      nombre_places_demandees,
    });
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// propriétaire accepte ou refuse
exports.mettreAJourReservation = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { id } = req.params; // id réservation
    const { statut } = req.body; // 'acceptee'|'refusee'|'annulee'
   console.log("iooooooooooooooooooooooooooooooooooooo")
    const reservation = await Reservation.findByPk(id, {
      include: [{ model: Trajet, as: "trajet" }],
      transaction: t,
      lock: true,
    });

    if (!reservation) {
      await t.rollback();
      return res.status(404).json({ error: "Réservation introuvable" });
    }

    // Vérifier que le nouveau statut est valide
    const statutsValides = ["acceptee", "refusee", "annulee"];
    if (!statutsValides.includes(statut)) {
      await t.rollback();
      return res.status(400).json({
        error: "Statut non valide. Utiliser 'acceptee', 'refusee' ou 'annulee'",
      });
    }

    // Vérifications d'autorisation selon le statut
    if (statut === "acceptee" || statut === "refusee") {
      // Seul le propriétaire du trajet peut accepter/refuser
      if (reservation.trajet.id_proprietaire !== req.utilisateur.id) {
        await t.rollback();
        return res.status(403).json({ error: "Non propriétaire du trajet" });
      }
    } else if (statut === "annulee") {
      console.log("itokooooooooooaaaaaaaaaaaaa")
      // L'utilisateur doit être soit le propriétaire du trajet, soit le passager
      const estProprietaire =
        reservation.trajet.id_proprietaire === req.utilisateur.id;
      const estPassager = reservation.id_etudiant === req.utilisateur.id;

      if (!estProprietaire && !estPassager) {
        await t.rollback();
        console.log("1")
        return res.status(403).json({
          error: "Non autorisé à annuler cette réservation",
        });
      }
    }

    // Validation des transitions de statut
    const transitionsValides = {
      en_attente: ["acceptee", "refusee", "annulee"],
      acceptee: ["annulee"],
      refusee: [], // Aucune transition possible depuis "refusee"
      annulee: [], // Aucune transition possible depuis "annulee"
    };

    const transitionsPossibles = transitionsValides[reservation.statut];
    if (!transitionsPossibles.includes(statut)) {
      await t.rollback();
      return res.status(400).json({
        error: `Transition impossible de ${reservation.statut} vers ${statut}`,
      });
    }

    // Traitement spécial pour l'acceptation et l'annulation
    if (statut === "acceptee") {
      const placesReq = reservation.nombre_places_demandees;
      const trajet = await Trajet.findByPk(reservation.id_trajet, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      if (trajet.places_disponibles < placesReq) {
        await t.rollback();
        return res.status(400).json({ error: "Places insuffisantes" });
      }

      await reservation.update({ statut }, { transaction: t });
      await trajet.decrement("places_disponibles", {
        by: placesReq,
        transaction: t,
      });
    } else if (statut === "annulee" && reservation.statut === "acceptee") {
      // Si on annule une réservation acceptée, il faut remettre les places
      const placesReq = reservation.nombre_places_demandees;
      const trajet = await Trajet.findByPk(reservation.id_trajet, {
        transaction: t,
        lock: t.LOCK.UPDATE,
      });

      await reservation.update({ statut }, { transaction: t });
      await trajet.increment("places_disponibles", {
        by: placesReq,
        transaction: t,
      });
    } else {
      // Pour les autres cas (refus ou annulation d'une réservation en attente)
      await reservation.update({ statut }, { transaction: t });
    }

    await t.commit();

    // Recharger la réservation avec les relations pour la réponse
    const reservationMaj = await Reservation.findByPk(id, {
      include: [{ model: Trajet, as: "trajet" }],
    });

    res.json(reservationMaj);
  } catch (err) {
    await t.rollback();
    console.error("Erreur mise à jour réservation:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.listerReservationsPourUtilisateur = async (req, res) => {
  try {
    // si propriétaire : lister les réservations sur ses trajets
    if (req.utilisateur.role === "proprietaire") {
      console.log("atato koa aa");
      const reservations = await Reservation.findAll({
        include: [{ model: Trajet, as: "trajet" }],
        where: {},
      });
      // filtrer par propriétaire
      const filtered = reservations.filter(
        (r) => r.trajet && r.trajet.id_proprietaire === req.utilisateur.id
      );
      return res.json(filtered);
    }
    // si étudiant : ses réservations
    const mesReservations = await Reservation.findAll({
      where: { id_etudiant: req.utilisateur.id },
      include: [{ model: Trajet, as: "trajet" }],
    });
    return res.json(mesReservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
