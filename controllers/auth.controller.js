import authService from "../services/auth.service.js";

class AuthController {
  async inscription(req, res) {
    try {
      const { nom, prenom, pseudo, email, mot_de_passe } = req.body;
      const nouvelUtilisateur = await authService.inscription(
        nom,
        prenom,
        pseudo,
        email,
        mot_de_passe
      );
      res.status(201).json({ nouvelUtilisateur });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async connexion(req, res) {
    try {
      const { pseudo, mot_de_passe } = req.body;
      const token = await authService.connexion(pseudo, mot_de_passe);

      res.cookie("jwt", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 3600000,
      });
      console.log("Cookie reçu :", req.cookies.jwt);

      res.status(200).json({ message: "Connexion reussie" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deconnexion(req, res) {
    try {
      res.clearCookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
        path: "/",
      });
      console.log("Cookie supprimé : ", req.cookies.jwt);
      res.status(200).json({ message: "Deconnexion reussie" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async verifierToken(req, res, next) {
    try {
      const token = req.cookies.jwt; // Récupère le token JWT du cookie
      if (!token) {
        return res.status(401).json({ error: "Token manquant" });
      }

      const decoded = jwt.verify(token, config.JWT_SECRET); // Vérifie le token
      res.status(200).json({
        message: "Token valide",
        utilisateurId: decoded.utilisateur._id,
      });
      next();
    } catch (error) {
      res.status(403).json({ error: "Token invalide" });
    }
  }
}

export default new AuthController();
