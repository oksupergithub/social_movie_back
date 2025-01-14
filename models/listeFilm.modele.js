import mongoose from "mongoose";

const ListFilmSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  date_creation: { type: Date, required: true },

  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: true,
  },
});

const ListeFilm = mongoose.model("ListeFilm", ListFilmSchema);

export default ListeFilm;
