import express from "express";
import historiqueCopieListeController from "../controllers/historiqueCopieListe.controller.js";

const Router = express.Router();
Router.get("/", historiqueCopieListeController.getAllHistoriqueCopieListes);
Router.get(
  "/:historiqueCopieListeId",
  historiqueCopieListeController.getHistoriqueCopieListeById
);
Router.post("/", historiqueCopieListeController.createHistoriqueCopieListe);
Router.put(
  "/:historiqueCopieListeId",
  historiqueCopieListeController.updateHistoriqueCopieListe
);
Router.delete(
  "/:historiqueCopieListeId",
  historiqueCopieListeController.deleteHistoriqueCopieListe
);

export default Router;
