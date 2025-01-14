import mongoose from "mongoose";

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
