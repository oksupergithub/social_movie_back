import { config } from "./config.js";
console.log("1. Début de index.js");
console.log("2. Avant dotenv.config()");
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";

console.log("API key : ", config.API_KEY);

import utilisateurRoutes from "./routes/utilisateur.routes.js";
console.log("3. Après dotenv.config()");
import TMDBRoutes from "./routes/TMDB.routes.js";
import listeFilmRoutes from "./routes/listeFilm.routes.js";
import historiqueCopieListeRoutes from "./routes/historiqueCopieListe.routes.js ";
console.log("4. Après import des routes");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/listeFilms", listeFilmRoutes);
app.use("/api/historiqueCopieListe", historiqueCopieListeRoutes);
app.use("/api/TMDB", TMDBRoutes);

const PORT = config.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log("Configuration chargée - API_KEY présente:", !!config.API_KEY);
});
