const Utilisateur = require("../models/utilisateur.modele.js");

class UtilisateurService {
  async getAllUtilisateurs() {
    try {
      const utilisateurs = await Utilisateur.find();
      return utilisateurs;
    } catch (error) {
      console.error(
        `Erreur dans getAllUtilisateurs services: ${error.message}`
      );
      throw error;
    }
  }

  async getUtilisateurById(id) {
    try {
      const utilisateur = await Utilisateur.findById(id);
      return utilisateur;
    } catch (error) {
      console.error(
        `Erreur dans getUtilisateurById services: ${error.message}`
      );
      throw error;
    }
  }

  async createUtilisateur(utilisateur) {
    try {
      const nouvelUtilisateur = new Utilisateur(utilisateur);
      nouvelUtilisateur.save();
      return nouvelUtilisateur;
    } catch (error) {
      console.error(`Erreur dans createUtilisateur services: ${error.message}`);
      throw error;
    }
  }

  /** utilisateur en paramètre est un objet utilisé pour mettre à jour un utilisateur dans la base de données. */
  async updateUtilisateur(id, utilisateur) {
    try {
      const updatedUtilisateur = await Utilisateur.findByIdAndUpdate(
        id,
        utilisateur,
        { new: true }
      );
      return updatedUtilisateur;
    } catch (error) {
      console.error(`Erreur dans updateUtilisateur services: ${error.message}`);
      throw error;
    }
  }

  async deleteUtilisateur(id) {
    try {
      const deletedUtilisateur = await Utilisateur.findByIdAndDelete(id);
      return deletedUtilisateur;
    } catch (error) {
      console.error(`Erreur dans deleteUtilisateur services: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new UtilisateurService();
