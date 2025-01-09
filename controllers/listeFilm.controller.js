const ListeFilmService = require("../services/listeFilm.service.js");

class ListeFilmController {
  async getAllListeFilms(req, res) {
    try {
      const listeFilms = await ListeFilmService.getAllListeFilms();
      res.status(200).json(listeFilms);
    } catch (error) {
      console.error(
        `Erreur dans getAllListeFilms controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async getListeFilmById(req, res) {
    try {
      const { listeFilmId } = req.params;
      const listeFilm = await ListeFilmService.getListeFilmById(listeFilmId);
      res.status(200).json(listeFilm);
    } catch (error) {
      console.error(
        `Erreur dans getListeFilmById controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  async createListeFilm(req, res) {
    try {
      const listeFilm = req.body;
      const nouvelleListeFilm = await ListeFilmService.createListeFilm(
        listeFilm
      );
      res.status(201).json(nouvelleListeFilm);
    } catch (error) {
      console.error(`Erreur dans createListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async updateListeFilm(req, res) {
    try {
      const { listeFilmId } = req.params;
      const listeFilm = req.body;
      const updatedListeFilm = await ListeFilmService.updateListeFilm(
        listeFilmId,
        listeFilm
      );
      res.status(200).json(updatedListeFilm);
    } catch (error) {
      console.error(`Erreur dans updateListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async deleteListeFilm(req, res) {
    try {
      const { listeFilmId } = req.params;
      const deletedListeFilm = await ListeFilmService.deleteListeFilm(
        listeFilmId
      );
      res.status(200).json(deletedListeFilm);
    } catch (error) {
      console.error(`Erreur dans deleteListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new ListeFilmController();
