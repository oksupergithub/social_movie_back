const express = require("express");
const connectDB = require("./config/db");

const utilisateurRoutes = require("./routes/utilisateur.routes");
const ficheFilmRoutes = require("./routes/ficheFilm.routes");
const listeFilmRoutes = require("./routes/listeFilm.routes");
const historiqueCopieListeRoutes = require("./routes/historiqueCopieListe.routes");

const app = express();
connectDB();

app.use(express.json());
app.use("/api/utilisateurs", utilisateurRoutes);
app.use("/api/ficheFilms", ficheFilmRoutes);
app.use("/api/listeFilms", listeFilmRoutes);
app.use("/api/historiqueCopieListe", historiqueCopieListeRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
