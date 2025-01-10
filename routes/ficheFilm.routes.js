const router = require("express").Router();
const ficheFilmController = require("../controllers/ficheFilm.controller");

router.get("/", ficheFilmController.getAllFicheFilms);
router.get("/:ficheFilmId", ficheFilmController.getFicheFilmById);
router.post("/", ficheFilmController.createFicheFilm);
router.put("/:ficheFilmId", ficheFilmController.updateFicheFilm);
router.delete("/:ficheFilmId", ficheFilmController.deleteFicheFilm);

module.exports = router;
