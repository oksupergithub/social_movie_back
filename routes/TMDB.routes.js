import express from "express";
import TMDBController from "../controllers/TMDB.controller.js";

const router = express.Router();
router.get("/chercherFilms", TMDBController.chercherFilms);
router.get("/chercherFilms/:filmId", TMDBController.chercherFilmDetails);

export default router;
