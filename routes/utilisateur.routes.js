import express from "express";
import utilisateurController from "../controllers/utilisateur.controller.js";
import authMidlleware from "../services/auth.middleware.js";

const router = express.Router();
router.get(
  "/",
  authMidlleware.verifierToken,
  utilisateurController.getAllUtilisateurs
);
router.get(
  "/:utilisateurId",
  authMidlleware.verifierToken,
  utilisateurController.getUtilisateurById
);
router.post("/", utilisateurController.createUtilisateur);
router.put(
  "/:utilisateurId",
  authMidlleware.verifierToken,
  utilisateurController.updateUtilisateur
);
router.delete(
  "/:utilisateurId",
  authMidlleware.verifierToken,
  utilisateurController.deleteUtilisateur
);

export default router;
