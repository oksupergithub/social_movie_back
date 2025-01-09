const ListeFilm = require("../models/listeFilm.modele.js");

class ListeFilmService {
  async getAllListeFilms() {
    try {
      const listeFilms = await ListeFilm.find();
      return listeFilms;
    } catch (error) {
      console.error(`Erreur dans getAllListeFilms services: ${error.message}`);
      throw error;
    }
  }

  async getListeFilmById(id) {
    try {
      const listeFilm = await ListeFilm.findById(id);
      return listeFilm;
    } catch (error) {
      console.error(`Erreur dans getListeFilmById services: ${error.message}`);
      throw error;
    }
  }

  async createListeFilm(listeFilm) {
    try {
      const nouvelleListeFilm = new ListeFilm(listeFilm);
      nouvelleListeFilm.save();
      return nouvelleListeFilm;
    } catch (error) {
      console.error(`Erreur dans createListeFilm services: ${error.message}`);
      throw error;
    }
  }

  async updateListeFilm(id, listeFilm) {
    try {
      const updatedListeFilm = await ListeFilm.findByIdAndUpdate(
        id,
        listeFilm,
        { new: true }
      );
      return updatedListeFilm;
    } catch (error) {
      console.error(`Erreur dans updateListeFilm services: ${error.message}`);
      throw error;
    }
  }

  async deleteListeFilm(id) {
    try {
      const deletedListeFilm = await ListeFilm.findByIdAndDelete(id);
      return deletedListeFilm;
    } catch (error) {
      console.error(`Erreur dans deleteListeFilm services: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new ListeFilmService();
