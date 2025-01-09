const router = require("express").Router();
const ListeFilmController = require("../controllers/listeFilm.controller");

router.get("/", ListeFilmController.getAllListeFilms);
router.get("/:listeFilmId", ListeFilmController.getListeFilmById);
router.post("/", ListeFilmController.createListeFilm);
router.put("/:listeFilmId", ListeFilmController.updateListeFilm);
router.delete("/:listeFilmId", ListeFilmController.deleteListeFilm);

module.exports = router;
