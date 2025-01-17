// src/middlewares/auth.middleware.js
import jwt from "jsonwebtoken";
import config from "../config.js";

class AuthMiddleware {
  static verifierToken(req, res, next) {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ error: "Accès refusé : token manquant" });
    }

    try {
      const decoded = jwt.verify(token, config.JWT_SECRET);
      req.utilisateurId = decoded.utilisateur._id;
      next();
    } catch (error) {
      console.error("Erreur de vérification du token :", error.message);
      return res.status(403).json({ error: "Token invalide" });
    }
  }
}

export default AuthMiddleware;
