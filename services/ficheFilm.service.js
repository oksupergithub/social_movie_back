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
}

module.exports = new FicheFilmService();
