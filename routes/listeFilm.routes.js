import express from "express";
import listeFilmController from "../controllers/listeFilm.controller.js";
import authMiddleware from "../services/auth.middleware.js";

const router = express.Router();
router.get(
  "/",
  authMiddleware.verifierToken,
  listeFilmController.getAllListeFilms
);
router.get(
  "/:listeFilmId/",
  authMiddleware.verifierToken,
  listeFilmController.getListeFilmById
);
router.post(
  "/",
  authMiddleware.verifierToken,
  listeFilmController.createListeFilm
);
router.put(
  "/:listeFilmId/",
  authMiddleware.verifierToken,
  listeFilmController.updateListeFilm
);
router.delete(
  "/:listeFilmId",
  authMiddleware.verifierToken,
  listeFilmController.deleteListeFilm
);
router.post(
  "/:listeFilmId/cloner",
  authMiddleware.verifierToken,
  listeFilmController.clonerListeFilm
);

export default router;
