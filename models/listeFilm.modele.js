import mongoose from "mongoose";

const ListeFilmSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  description: { type: String },
  date_creation: { type: Date, required: true },
  films: [
    {
      type: Number, // ID des films depuis l'API TMDB
    },
  ],
  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: true,
  },
});

const ListeFilm = mongoose.model("ListeFilm", ListeFilmSchema);

export default ListeFilm;
