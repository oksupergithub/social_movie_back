import jwt from "jsonwebtoken";
import config from "../config.js";

class AuthMiddleware {
  static verifierToken(req, res, next) {
    try {
      const token = req.cookies.jwt;
      if (!token) {
        return res.status(401).json({ error: "Accès refusé : token manquant" });
      }
      const decodeToken = jwt.verify(token, config.JWT_SECRET);
      console.log("Utilisateur décodé :", decodeToken.utilisateur);
      req.utilisateur = decodeToken.utilisateur;

      next();
    } catch (error) {
      res.status(403).json({ message: "Token invalide" });
    }
  }
}
export default AuthMiddleware;
