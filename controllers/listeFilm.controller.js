import listeFilmService from "../services/listeFilm.service.js";
import historiqueCopieListeService from "../services/historiqueCopieListe.service.js";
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
      const { nom, description, films } = req.body;

      if (!nom) {
        return res.status(400).json({ error: "Nom de la liste manquant" });
      }

      films = Array.isArray(films) ? films.map(Number).filter(Boolean) : []; // Convertit les éléments en nombres et supprime les valeurs falsy

      if (utilisateurId) {
        const nouvelleListeFilm = await listeFilmService.createListeFilm(
          utilisateurId,
          { nom, description, films }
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
      let { nom, description, films } = req.body;

      films = Array.isArray(films) ? films.map(Number).filter(Boolean) : []; // Convertit les éléments en nombres et supprime les valeurs falsy

      if (utilisateurId) {
        const updatedListeFilm = await listeFilmService.updateListeFilm(
          utilisateurId,
          listeFilmId,
          { nom, description, films }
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

  async clonerListeFilm(req, res) {
    try {
      const utilisateurId = req.utilisateurId;
      const { listeFilmId } = req.params;

      if (utilisateurId) {
        const sourceListeFilm = await listeFilmService.getListeFilmById(
          listeFilmId
        );
        console.log("Liste a cloné (source) : ", sourceListeFilm);
        if (!sourceListeFilm) {
          return res
            .status(404)
            .json({ error: "ListeFilm source introuvable" });
        }
        const nouvelleListeFilm = await listeFilmService.createListeFilm(
          utilisateurId,
          {
            nom: sourceListeFilm.nom,
            description: sourceListeFilm.description,
            films: sourceListeFilm.films,
          }
        );
        // Ajout d'une entrée HistoriqueCopieListe
        await historiqueCopieListeService.createHistoriqueCopieListe({
          nomListe: sourceListeFilm.nom,
          date_copie: new Date(),
          copie_depuis: sourceListeFilm._id,
          copie_vers: nouvelleListeFilm._id,
          utilisateur: utilisateurId,
        });

        res.status(201).json(nouvelleListeFilm);
      } else {
        res.status(400).json({ error: "UtilisateurId manquant" });
      }
    } catch (error) {
      console.error(`Erreur dans clonerListeFilm controller: ${error.message}`);
      res.status(500).json({ error: error.message });
    }
  }
}

export default new ListeFilmController();
