const utilisateurService = require("../services/utilisateur.service.js");
const Utilisateur = require("../models/utilisateur.modele.js");

class UtilisateurController {
  async getAllUtilisateurs(req, res) {
    try {
      const utilisateurs = await utilisateurService.getAllUtilisateurs();
      res.status(200).json(utilisateurs);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getUtilisateurById(req, res) {
    try {
      const { utilisateurId } = req.params;
      const utilisateur = await utilisateurService.getUtilisateurById(
        utilisateurId
      );
      res.status(200).json(utilisateur);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createUtilisateur(req, res) {
    try {
      const utilisateur = req.body;
      const nouvelUtilisateur = await utilisateurService.createUtilisateur(
        utilisateur
      );
      res.status(201).json(nouvelUtilisateur);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateUtilisateur(req, res) {
    try {
      const { utilisateurId } = req.params;
      const utilisateur = req.body;
      const updatedUtilisateur = await utilisateurService.updateUtilisateur(
        utilisateurId,
        utilisateur
      );
      res.status(200).json(updatedUtilisateur);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteUtilisateur(req, res) {
    try {
      const { utilisateurId } = req.params;
      const deletedUtilisateur = await utilisateurService.deleteUtilisateur(
        utilisateurId
      );
      res.status(200).json(deletedUtilisateur);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UtilisateurController();
