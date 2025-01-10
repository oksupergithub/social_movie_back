const router = require("express").Router();
const listeFilmController = require("../controllers/listeFilm.controller");

router.get("/", listeFilmController.getAllListeFilms);
router.get("/:listeFilmId/", listeFilmController.getListeFilmById);
router.post("/", listeFilmController.createListeFilm);
router.put("/:listeFilmId/", listeFilmController.updateListeFilm);
router.delete("/:listeFilmId", listeFilmController.deleteListeFilm);

module.exports = router;
