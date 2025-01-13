import dotenv from "dotenv";
dotenv.config();

export const config = {
  API_KEY: process.env.API_KEY,
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
};

if (!config.API_KEY) {
  throw new Error("API_KEY manquante dans le fichier .env");
}
