import ky from "ky-universal";
import { config } from "../config.js";
console.log("A. Début de TMDB.service.js");

class TMDBService {
  constructor() {
    this.API_KEY = config.API_KEY;
    if (!this.API_KEY) {
      console.error(
        "ERREUR: API_KEY non définie dans les variables d'environnement"
      );
    }
  }

  async chercherFilms(query) {
    if (!query) {
      throw new Error("Veuillez fournir des paramètres de recherche.");
    }

    try {
      console.log("api_key dans TMDBService : ", this.API_KEY);
      const reponse = await ky.get(
        `https://api.themoviedb.org/3/search/movie`,
        {
          searchParams: {
            api_key: this.API_KEY,
            query,
          },
        }
      );
      const data = await reponse.json();
      return data.results;
    } catch (error) {
      console.error(`Erreur lors de la recherche de films: ${error.message}`);
      throw error;
    }
  }

  async chercherFilmDetails(filmId) {
    const reponse = await ky.get(
      `https://api.themoviedb.org/3/movie/${filmId}`,
      {
        searchParams: {
          api_key: this.API_KEY,
          filmId,
        },
      }
    );
    const data = await reponse.json();
    return data;
  }
  catch(error) {
    console.error(`Erreur lors de la recherche de films: ${error.message}`);
    throw error;
  }
}

export default new TMDBService();
