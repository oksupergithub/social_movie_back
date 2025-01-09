const FicheFilm = require("../models/ficheFilm.modele.js");

class FicheFilmService {
  async getAllFicheFilms() {
    try {
      const ficheFilms = await FicheFilm.find();
      return ficheFilms;
    } catch (error) {
      console.error(`Erreur dans getAllFicheFilms services: ${error.message}`);
      throw error;
    }
  }

  async getFicheFilmById(id) {
    try {
      const ficheFilm = await FicheFilm.findById(id);
      return ficheFilm;
    } catch (error) {
      console.error(`Erreur dans getFicheFilmById services: ${error.message}`);
      throw error;
    }
  }

  async createFicheFilm(ficheFilm) {
    try {
      const nouvelleFicheFilm = new FicheFilm(ficheFilm);
      nouvelleFicheFilm.save();
      return nouvelleFicheFilm;
    } catch (error) {
      console.error(`Erreur dans createFicheFilm services: ${error.message}`);
      throw error;
    }
  }

  async updateFicheFilm(id, ficheFilm) {
    try {
      const updatedFicheFilm = await FicheFilm.findByIdAndUpdate(
        id,
        ficheFilm,
        { new: true }
      );
      return updatedFicheFilm;
    } catch (error) {
      console.error(`Erreur dans updateFicheFilm services: ${error.message}`);
      throw error;
    }
  }

  async deleteFicheFilm(id) {
    try {
      const deletedFicheFilm = await FicheFilm.findByIdAndDelete(id);
      return deletedFicheFilm;
    } catch (error) {
      console.error(`Erreur dans deleteFicheFilm services: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new FicheFilmService();
