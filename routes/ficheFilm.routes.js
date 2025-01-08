const express = require("express");
const router = require("express").Router();
const FicheFilmController = require("../controllers/ficheFilm.controller");

router.get("/", FicheFilmController.getAllFicheFilms);

module.exports = router;
