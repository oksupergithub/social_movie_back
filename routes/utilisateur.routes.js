import express from "express";
import utilisateurController from "../controllers/utilisateur.controller.js";
import authMiddleware from "../services/auth.middleware.js";

const router = express.Router();
router.get(
  "/",
  //   authMiddleware.verifierToken,
  utilisateurController.getAllUtilisateurs
);
router.get(
  "/:utilisateurId",
  authMiddleware.verifierToken,
  utilisateurController.getUtilisateurById
);
router.post("/", utilisateurController.createUtilisateur);
router.put(
  "/:utilisateurId",
  authMiddleware.verifierToken,
  utilisateurController.updateUtilisateur
);
router.delete(
  "/:utilisateurId",
  authMiddleware.verifierToken,
  utilisateurController.deleteUtilisateur
);

export default router;
