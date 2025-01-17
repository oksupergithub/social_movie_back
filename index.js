import config from "./config.js";
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";

import utilisateurRoutes from "./routes/utilisateur.routes.js";
import TMDBRoutes from "./routes/TMDB.routes.js";
import listeFilmRoutes from "./routes/listeFilm.routes.js";
import historiqueCopieListeRoutes from "./routes/historiqueCopieListe.routes.js ";
import authRoutes from "./routes/auth.routes.js";

const app = express();
connectDB();

app.use(
  cors({
    origin: "http://localhost:5173", // Domaine du frontend
    credentials: true, // Autorise l'envoi des cookies
  })
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/listeFilms", listeFilmRoutes);
app.use("/api/historiqueCopieListe", historiqueCopieListeRoutes);
app.use("/api/TMDB", TMDBRoutes);

const PORT = config.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log("Configuration chargée - API_KEY présente:", !!config.API_KEY);
});

export default app;
