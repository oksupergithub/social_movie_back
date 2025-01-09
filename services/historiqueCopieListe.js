const HistoriqueCopieListe = require("../models/historiqueCopieListe.modele.js");

class HistoriqueCopieListeService {
  async getAllHistoriqueCopieListes() {
    try {
      const historiqueCopieListes = await HistoriqueCopieListe.find();
      return historiqueCopieListes;
    } catch (error) {
      console.error(
        `Erreur dans getAllHistoriqueCopieListes service: ${error.message}`
      );
      throw error;
    }
  }

  async getHistoriqueCopieListeById(id) {
    try {
      const historiqueCopieListe = await HistoriqueCopieListe.findById(id);
      return historiqueCopieListe;
    } catch (error) {
      console.error(
        `Erreur dans getHistoriqueCopieListeById service: ${error.message}`
      );
      throw error;
    }
  }

  async createHistoriqueCopieListe(historiqueCopieListe) {
    try {
      const nouveauHistoriqueCopieListe = new HistoriqueCopieListe(
        historiqueCopieListe
      );
      nouveauHistoriqueCopieListe.save();
      return nouveauHistoriqueCopieListe;
    } catch (error) {
      console.error(
        `Erreur dans createHistoriqueCopieListe service: ${error.message}`
      );
      throw error;
    }
  }

  async updateHistoriqueCopieListe(id, historiqueCopieListe) {
    try {
      const updatedHistoriqueCopieListe =
        await HistoriqueCopieListe.findByIdAndUpdate(id, historiqueCopieListe, {
          new: true,
        });
      return updatedHistoriqueCopieListe;
    } catch (error) {
      console.error(
        `Erreur dans updateHistoriqueCopieListe service: ${error.message}`
      );
      throw error;
    }
  }

  async deleteHistoriqueCopieListe(id) {
    try {
      const deletedHistoriqueCopieListe =
        await HistoriqueCopieListe.findByIdAndDelete(id);
      return deletedHistoriqueCopieListe;
    } catch (error) {
      console.error(
        `Erreur dans deleteHistoriqueCopieListe service: ${error.message}`
      );
      throw error;
    }
  }
}

module.exports = new HistoriqueCopieListeService();
