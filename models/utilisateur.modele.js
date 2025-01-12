import mongoose from "mongoose";

const utilisateurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  pseudo: { type: String, required: true },
  email: { type: String, required: true },
  mot_de_passe: { type: String, required: true },
  date_creation: { type: Date, default: Date.now },
});

// Ajout d'un champ virtuel pour accéder aux fiches de film
utilisateurSchema.virtual("fichesFilm", {
  ref: "FicheFilm", // Le modèle à utiliser
  localField: "_id", // Le champ local à faire correspondre
  foreignField: "utilisateur", // Le champ dans FicheFilm qui contient la référence
});

utilisateurSchema.virtual("listeFilm", {
  ref: "ListeFilm", // Le modèle à utiliser
  localField: "_id", // Le champ local à faire correspondre
  foreignField: "utilisateur", // Le champ utilisateur dans ListeFilm stocke l'ID de l'utilisateur
});

const Utilisateur = mongoose.model("Utilisateur", utilisateurSchema);

export default Utilisateur;
