import listeFilmService from "../services/listeFilm.service.js"; // Importez votre service
class ListeFilmController {
  async getAllListeFilms(req, res) {
    try {
      const utilisateurId = req.utilisateurId;

      let listeFilms;

      if (utilisateurId) {
        listeFilms = await listeFilmService.getAllListeFilms(utilisateurId);
      }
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
      const listeFilm = await listeFilmService.getListeFilmById(listeFilmId);
      res.status(200).json(listeFilm);
    } catch (error) {
      console.error(
        `Erreur dans getListeFilmById controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }

  // Liste toujours associé à un utilisateur
  async createListeFilm(req, res) {
    try {
      const utilisateurId = req.utilisateurId;
      const { nom, description } = req.body;

      if (!nom) {
        return res.status(400).json({ error: "Nom de la liste manquant" });
      }

      if (utilisateurId) {
        const nouvelleListeFilm = await listeFilmService.createListeFilm(
          utilisateurId,
          { nom, description }
        );
        res.status(201).json(nouvelleListeFilm);
      } else {
        res.status(400).json({ error: "UtilisateurId manquant" });
      }
    } catch (error) {
      console.error(`Erreur dans createListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async updateListeFilm(req, res) {
    try {
      const utilisateurId = req.utilisateurId;
      const { listeFilmId } = req.params;
      const { nom, description } = req.body;

      if (utilisateurId) {
        const updatedListeFilm = await listeFilmService.updateListeFilm(
          utilisateurId,
          listeFilmId,
          { nom, description }
        );
        res.status(200).json(updatedListeFilm);
      } else {
        res.status(400).json({ error: "UtilisateurId manquant" });
      }
    } catch (error) {
      console.error(`Erreur dans updateListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async deleteListeFilm(req, res) {
    try {
      const utilisateurId = req.utilisateurId;
      const { listeFilmId } = req.params;

      if (utilisateurId) {
        const deletedListeFilm = await listeFilmService.deleteListeFilm(
          listeFilmId,
          utilisateurId
        );
        res.status(200).json(deletedListeFilm);
      } else {
        res.status(400).json({ error: "UtilisateurId manquant" });
      }
    } catch (error) {
      console.error(`Erreur dans deleteListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }

  async addFilmToListeFilm(req, res) {
    try {
      const utilisateurId = req.utilisateurId;
      const { listeFilmId } = req.params;
      const { filmId } = req.body;

      if (utilisateurId) {
        const updatedListeFilm = await listeFilmService.addFilmToListeFilm(
          utilisateurId,
          listeFilmId,
          filmId
        );
        res.status(200).json(updatedListeFilm);
      } else {
        res.status(400).json({ error: "UtilisateurId manquant" });
      }
    } catch (error) {
      console.error(
        `Erreur dans addFilmToListeFilm controller: ${error.message}`
      );
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ListeFilmController();
