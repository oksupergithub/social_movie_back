const express = require("express");
const router = require("express").Router();
const FicheFilmController = require("../controllers/ficheFilm.controller");

router.get("/", FicheFilmController.getAllFicheFilms);
router.get("/:ficheFilmId", FicheFilmController.getFicheFilmById);
router.post("/", FicheFilmController.createFicheFilm);
router.put("/:ficheFilmId", FicheFilmController.updateFicheFilm);
router.delete("/:ficheFilmId", FicheFilmController.deleteFicheFilm);

module.exports = router;
