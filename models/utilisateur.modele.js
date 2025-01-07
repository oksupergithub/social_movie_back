const mongoose = require("mongoose");

const utilisateurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  pseudo: { type: String, required: true },
  email: { type: String, required: true },
  mot_de_passe: { type: String, required: true },
  date_creation: { type: Date, default: Date.now },
});

utilisateurSchema.pre("save", function (next) {
  console.log("Tentative de sauvegarde d'un utilisateur:", this);
  next();
});

module.exports = mongoose.model("Utilisateur", utilisateurSchema);
