const ficheFilmService = require("../services/ficheFilm.service.js");

class FicheFilmController {
  async getAllFicheFilms(req, res) {
    try {
      const ficheFilms = await ficheFilmService.getAllFicheFilms();
      res.status(200).json(ficheFilms);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getFicheFilmById(req, res) {
    try {
      const { ficheFilmId } = req.params;
      const ficheFilm = await ficheFilmService.getFicheFilmById(ficheFilmId);
      res.status(200).json(ficheFilm);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createFicheFilm(req, res) {
    try {
      const ficheFilm = req.body;
      const nouvelleFicheFilm = await ficheFilmService.createFicheFilm(
        ficheFilm
      );
      res.status(201).json(nouvelleFicheFilm);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateFicheFilm(req, res) {
    try {
      const { ficheFilmId } = req.params;
      const ficheFilm = req.body;
      const updatedFicheFilm = await ficheFilmService.updateFicheFilm(
        ficheFilmId,
        ficheFilm
      );
      res.status(200).json(updatedFicheFilm);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteFicheFilm(req, res) {
    try {
      const { ficheFilmId } = req.params;
      const deletedFicheFilm = await ficheFilmService.deleteFicheFilm(
        ficheFilmId
      );
      res.status(200).json(deletedFicheFilm);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new FicheFilmController();
