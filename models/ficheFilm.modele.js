const moongoose = require("mongoose");

const ficheFilmSchema = new moongoose.Schema({
  titre: { type: String, required: true },
  image: { type: String },
  plateforme: { type: String, required: true },
  resume: { type: String, required: true },
  genre: { type: String, required: true },
  dateSortie: { type: Date, required: true },
  commentaire: { type: String },
  note: { type: Number },
});

module.exports = moongoose.model("FicheFilm", ficheFilmSchema);
