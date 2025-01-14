import express from "express";
import listeFilmController from "../controllers/listeFilm.controller.js";
import auth from "../services/auth.middleware.js";

const router = express.Router();
router.get("/", auth, listeFilmController.getAllListeFilms);
router.get("/:listeFilmId/", auth, listeFilmController.getListeFilmById);
router.post("/", auth, listeFilmController.createListeFilm);
router.put("/:listeFilmId/", auth, listeFilmController.updateListeFilm);
router.delete("/:listeFilmId", auth, listeFilmController.deleteListeFilm);
// router.post("/:listeFilmId/films/:filmId", listeFilmController.addFilmToListeFilm);

export default router;
