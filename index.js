const express = require("express");
const connectDB = require("./config/db");

const utilisateurRoutes = require("./routes/utilisateur.routes");

const app = express();
connectDB();

app.use(express.json());
app.use("/api/utilisateurs", utilisateurRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
