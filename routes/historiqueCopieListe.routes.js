const Router = require("express").Router();
const HistoriqueCopieListeController = require("../controllers/historiqueCopieListe.controller");

Router.get("/", HistoriqueCopieListeController.getAllHistoriqueCopieListes);
Router.get(
  "/:historiqueCopieListeId",
  HistoriqueCopieListeController.getHistoriqueCopieListeById
);
Router.post("/", HistoriqueCopieListeController.createHistoriqueCopieListe);
Router.put(
  "/:historiqueCopieListeId",
  HistoriqueCopieListeController.updateHistoriqueCopieListe
);
Router.delete(
  "/:historiqueCopieListeId",
  HistoriqueCopieListeController.deleteHistoriqueCopieListe
);

module.exports = Router;
