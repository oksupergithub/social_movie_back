import dotenv from "dotenv";
dotenv.config();

const config = {
  API_KEY: process.env.API_KEY,
  PORT: process.env.PORT,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
};

if (!config.API_KEY) {
  throw new Error("API_KEY manquante dans le fichier .env");
}

export default config;
