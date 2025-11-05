module.exports = function (requiredRole) {
  return (req, res, next) => {
    if (!req.utilisateur)
      return res.status(401).json({ error: "Utilisateur non authentifié" });
    if (req.utilisateur.role !== requiredRole)
      return res.status(403).json({ error: "Accès interdit" });
    next();
  };
};
