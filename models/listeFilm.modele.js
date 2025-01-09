const mongoose = require("mongoose");

const listFilmSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  date_creation: { type: Date, required: true },

  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: true,
  },
  fichesFilm: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FicheFilm",
    },
  ],
});

module.exports = mongoose.model("ListeFilm", listFilmSchema);
