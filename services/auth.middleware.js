import jwt from "jsonwebtoken";
import config from "../config.js";

class AuthMiddleware {
  static verifierToken(req, res, next) {
    const token = req.cookies.jwt;
    if (!token) {
      return res.status(401).json({ error: "Accès refusé : token manquant" });
    }

    try {
      const decodeToken = jwt.verify(token, config.JWT_SECRET);
      req.utilisateurId = decodeToken.utilisateur._id;
      next();
    } catch (error) {
      return res.status(403).json({ error: "Token invalide" });
    }
  }
}
export default AuthMiddleware;
