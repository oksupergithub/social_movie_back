const mongoose = require("mongoose");

const ficheFilmSchema = new mongoose.Schema({
  titre: { type: String, required: true },
  image: { type: String },
  plateforme: { type: String, required: true },
  resume: { type: String, required: true },
  genre: { type: String, required: true },
  date_sortie: { type: Date, required: true },
  commentaire: { type: String },
  note: { type: Number },

  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: true,
  },

  listesFilm: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ListeFilm",
  },
});

module.exports = mongoose.model("FicheFilm", ficheFilmSchema);
