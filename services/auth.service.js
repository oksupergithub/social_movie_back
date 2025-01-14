import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Utilisateur from "../models/utilisateur.modele.js";
import config from "../config.js";

class AuthService {
  JWT_SECRET = config.JWT_SECRET;

  genererToken(utilisateur) {
    return jwt.sign({ utilisateur }, this.JWT_SECRET, { expiresIn: "1h" });
  }

  verifierToken(token) {
    try {
      return jwt.verify(token, this.JWT_SECRET);
    } catch (error) {
      console.error(
        `Erreur lors de la verification du token: ${error.message}`
      );
      throw new Error("Token non valide");
    }
  }

  async inscription(nom, prenom, pseudo, email, motDePasse) {
    try {
      const utilisateurExistant = await Utilisateur.findOne({
        email,
      });
      if (utilisateurExistant) {
        throw new Error("Un élément est incorrect");
      }

      const motDePasseHash = await bcrypt.hash(motDePasse, 10);
      const nouvelUtilisateur = await Utilisateur.create({
        nom,
        prenom,
        pseudo,
        email,
        mot_de_passe: motDePasseHash,
      });
      return nouvelUtilisateur;
    } catch (error) {
      console.error(`Erreur lors de l'inscription: ${error.message}`);
      throw error;
    }
  }

  async connexion(pseudo, motDePasse) {
    try {
      const utilisateur = await Utilisateur.findOne({ pseudo });
      if (!utilisateur) {
        throw new Error("Utilisateur non trouvé");
      }
      const isMotDePasseValide = await bcrypt.compare(
        motDePasse,
        utilisateur.mot_de_passe
      );
      if (!isMotDePasseValide) {
        throw new Error("Mot de passe incorrect");
      }
      return this.genererToken(utilisateur);
    } catch (error) {
      console.error(`Erreur lors de la connexion: ${error.message}`);
      throw error;
    }
  }
}

export default new AuthService();
