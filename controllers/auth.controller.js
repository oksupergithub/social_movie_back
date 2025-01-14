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
        // secure: true,
        // maxAge: 3600000,
      });
      console.log("Cookie reçu :", req.cookies.jwt);

      res.status(200).json({ message: "Connexion reussie" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new AuthController();
