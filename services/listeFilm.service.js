import ListeFilm from "../models/listeFilm.modele.js";
class ListeFilmService {
  async getAllListeFilms(utilisateurId) {
    try {
      const listeFilms = await ListeFilm.find({ utilisateur: utilisateurId });
      return listeFilms;
    } catch (error) {
      console.error(`Erreur dans getAllListeFilms services: ${error.message}`);
      throw error;
    }
  }

  async getListeFilmById(listeFilmId) {
    try {
      const listeFilm = await ListeFilm.findOne({
        _id: listeFilmId,
      });
      return listeFilm;
    } catch (error) {
      console.error(`Erreur dans getListeFilmById services: ${error.message}`);
      throw error;
    }
  }

  async createListeFilm(utilisateurId, listeFilm) {
    try {
      const nouvelleListeFilm = await ListeFilm.create({
        ...listeFilm,
        utilisateur: utilisateurId,
        date_creation: new Date(),
      });
      return nouvelleListeFilm;
    } catch (error) {
      console.error(`Erreur dans createListeFilm services: ${error.message}`);
      throw error;
    }
  }

  async updateListeFilm(utilisateurId, listFilmId, listeFilm) {
    try {
      const updatedListeFilm = await ListeFilm.findOneAndUpdate(
        { _id: listFilmId, utilisateur: utilisateurId },
        { $set: { ...listeFilm } },
        { new: true }
      );
      return updatedListeFilm;
    } catch (error) {
      console.error(`Erreur dans updateListeFilm services: ${error.message}`);
      throw error;
    }
  }

  async deleteListeFilm(listFilmId, utilisateurId) {
    try {
      const deletedListeFilm = await ListeFilm.findOneAndDelete({
        _id: listFilmId,
        utilisateur: utilisateurId,
      });
      return deletedListeFilm;
    } catch (error) {
      console.error(`Erreur dans deleteListeFilm services: ${error.message}`);
      throw error;
    }
  }

  // async clonerListeFilm(utilisateurId, listFilmId) {
  //   try {
  //     const clonedListeFilm = await ListeFilm.findOne({
  //       _id: listFilmId,
  //       utilisateur: utilisateurId,
  //     });
  //     return clonedListeFilm;
  //   } catch (error) {
  //     console.error(`Erreur dans clonerListeFilm services: ${error.message}`);
  //     throw error;
  //   }
  // }
}
export default new ListeFilmService();
