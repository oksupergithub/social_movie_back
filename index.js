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
import { setupSwagger } from "./config/swagger.js";

const app = express();
const PORT = config.PORT || 3001;

// Connexion à la base de données
connectDB();

// Configuration des middlewares
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

// Configuration des routes
app.use("/api/auth", authRoutes);
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/listeFilms", listeFilmRoutes);
app.use("/api/historiqueCopieListe", historiqueCopieListeRoutes);
app.use("/api/TMDB", TMDBRoutes);

// Configuration de Swagger
setupSwagger(app);

// Démarrage du serveur avec gestion d'erreur
const server = app
  .listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
    console.log(
      `Documentation Swagger disponible sur http://localhost:${PORT}/api-docs`
    );
    console.log("Configuration chargée - API_KEY présente:", !!config.API_KEY);
  })
  .on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `Le port ${PORT} est déjà utilisé. Assurez-vous qu'aucune autre instance du serveur ne tourne.`
      );
      console.error(
        "Exécutez la commande : lsof -i :3001 (Mac/Linux) ou netstat -ano | findstr :3001 (Windows)"
      );
      console.error(
        "Puis arrêtez le processus existant avant de redémarrer le serveur."
      );
    } else {
      console.error("Une erreur est survenue au démarrage du serveur:", err);
    }
    process.exit(1);
  });

// Gestion propre de l'arrêt du serveur
process.on("SIGTERM", () => {
  console.info("SIGTERM signal reçu. Arrêt gracieux du serveur.");
  server.close(() => {
    console.log("Serveur arrêté.");
    process.exit(0);
  });
});

export default app;
