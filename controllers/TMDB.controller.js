import TMDBService from "../services/TMDB.service.js";

class TMDBController {
  async chercherFilms(req, res) {
    try {
      const { query } = req.query;
      console.log("Query reçu :", query);

      if (!query) {
        res.status(400).json({ error: "Paramètres de recherche manquants." });
      }
      const films = await TMDBService.chercherFilms(query);
      console.log("Films trouvés :", films?.length);
      res.status(200).json(films);
    } catch (error) {
      console.error(`Erreur dans chercherFilms controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async chercherFilmDetails(req, res) {
    try {
      const { filmId } = req.params;

      if (filmId) {
        const film = await TMDBService.chercherFilmDetails(filmId);
        res.status(200).json(film);
      }
    } catch (error) {
      console.error(
        `Erreur dans chercherFilmsDetails controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }
}

export default new TMDBController();
