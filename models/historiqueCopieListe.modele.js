import mongoose from "mongoose";

const historiqueCopieListeSchema = new mongoose.Schema({
  nomListe: { type: String, required: true },
  date_copie: { type: Date, required: true },
  copie_depuis: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ListeFilm",
    required: true,
  },
  copie_vers: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ListeFilm",
    required: true,
  },
  utilisateur: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Utilisateur",
    required: true,
  },
});

const HistoriqueCopieListe = mongoose.model(
  "HistoriqueCopieListe",
  historiqueCopieListeSchema
);

export default HistoriqueCopieListe;
