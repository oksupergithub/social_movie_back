import mongoose from "mongoose";

/**
 * @swagger
 * components:
 *   schemas:
 *     Utilisateur:
 *       type: object
 *       required:
 *         - nom
 *         - prenom
 *         - pseudo
 *         - email
 *         - mot_de_passe
 *       properties:
 *         id:
 *           type: string
 *           description: ID auto-généré de l'utilisateur
 *         nom:
 *           type: string
 *           description: Nom de l'utilisateur
 *         prenom:
 *           type: string
 *           description: Prénom de l'utilisateur
 *         pseudo:
 *           type: string
 *           description: Pseudo unique de l'utilisateur
 *         email:
 *           type: string
 *           format: email
 *           description: Email de l'utilisateur
 *         mot_de_passe:
 *           type: string
 *           format: password
 *           description: Mot de passe de l'utilisateur
 *         date_creation:
 *           type: string
 *           format: date-time
 *           description: Date de création de l'utilisateur
 */
// Votre schéma mongoose ou définition de modèle ici
const UtilisateurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  pseudo: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  mot_de_passe: { type: String, required: true },
  date_creation: { type: Date, default: Date.now },
});

// Ajout d'un champ virtuel pour accéder aux fiches de film
UtilisateurSchema.virtual("fichesFilm", {
  ref: "FicheFilm", // Le modèle à utiliser
  localField: "_id", // Le champ local à faire correspondre
  foreignField: "utilisateur", // Le champ dans FicheFilm qui contient la référence
});

const Utilisateur = mongoose.model("Utilisateur", UtilisateurSchema);

export default Utilisateur;
