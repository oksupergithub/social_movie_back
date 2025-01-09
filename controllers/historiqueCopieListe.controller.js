const HistoriqueCopieListeService = require("../services/historiqueCopieListe.js");

class HistoriqueCopieListeController {
  async getAllHistoriqueCopieListes(req, res) {
    try {
      const historiqueCopieListes =
        await HistoriqueCopieListeService.getAllHistoriqueCopieListes();
      res.status(200).json(historiqueCopieListes);
    } catch (error) {
      console.error(
        `Erreur dans getAllHistoriqueCopieListes controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async getHistoriqueCopieListeById(req, res) {
    try {
      const { historiqueCopieListeId } = req.params;
      const historiqueCopieListe =
        await HistoriqueCopieListeService.getHistoriqueCopieListeById(
          historiqueCopieListeId
        );
      res.status(200).json(historiqueCopieListe);
    } catch (error) {
      console.error(
        `Erreur dans getHistoriqueCopieListeById controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async createHistoriqueCopieListe(req, res) {
    try {
      const historiqueCopieListe = req.body;
      const nouveauHistoriqueCopieListe =
        await HistoriqueCopieListeService.createHistoriqueCopieListe(
          historiqueCopieListe
        );
      res.status(201).json(nouveauHistoriqueCopieListe);
    } catch (error) {
      console.error(
        `Erreur dans createHistoriqueCopieListe controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async updateHistoriqueCopieListe(req, res) {
    try {
      const { historiqueCopieListeId } = req.params;
      const historiqueCopieListe = req.body;
      const updatedHistoriqueCopieListe =
        await HistoriqueCopieListeService.updateHistoriqueCopieListe(
          historiqueCopieListeId,
          historiqueCopieListe
        );
      res.status(200).json(updatedHistoriqueCopieListe);
    } catch (error) {
      console.error(
        `Erreur dans updateHistoriqueCopieListe controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async deleteHistoriqueCopieListe(req, res) {
    try {
      const { historiqueCopieListeId } = req.params;
      const deletedHistoriqueCopieListe =
        await HistoriqueCopieListeService.deleteHistoriqueCopieListe(
          historiqueCopieListeId
        );
      res.status(200).json(deletedHistoriqueCopieListe);
    } catch (error) {
      console.error(
        `Erreur dans deleteHistoriqueCopieListe controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new HistoriqueCopieListeController();
