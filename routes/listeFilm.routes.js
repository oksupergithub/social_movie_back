import express from "express";
import listeFilmController from "../controllers/listeFilm.controller.js";

const router = express.Router();
router.get("/", listeFilmController.getAllListeFilms);
router.get("/:listeFilmId/", listeFilmController.getListeFilmById);
router.post("/", listeFilmController.createListeFilm);
router.put("/:listeFilmId/", listeFilmController.updateListeFilm);
router.delete("/:listeFilmId", listeFilmController.deleteListeFilm);
// router.post("/:listeFilmId/films/:filmId", listeFilmController.addFilmToListeFilm);

export default router;
