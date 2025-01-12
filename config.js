// config.js
import dotenv from "dotenv";
// On importe dotenv qui permet de lire le fichier .env

// Cette ligne dit à dotenv : "Va lire mon fichier .env et mets toutes
// les variables dans process.env"
dotenv.config();

// Ici, on crée un objet qui contient toutes nos variables de configuration
export const config = {
  API_KEY: process.env.API_KEY,
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
};

// Si l'API_KEY n'existe pas, on arrête tout tout de suite
// C'est comme vérifier que l'électricité est bien branchée avant
// d'allumer les lumières
if (!config.API_KEY) {
  throw new Error("API_KEY manquante dans le fichier .env");
}
