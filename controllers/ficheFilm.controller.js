const FicheFilmService = require("../services/ficheFilm.service.js");
const FicheFilm = require("../models/ficheFilm.modele.js");

class FicheFilmController {
  async getAllFicheFilms(req, res) {
    try {
      const ficheFilms = await FicheFilmService.getAllFicheFilms();
      res.status(200).json(ficheFilms);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new FicheFilmController();
