import express from "express";
import utilisateurController from "../controllers/utilisateur.controller.js";

const router = express.Router();
router.get("/", utilisateurController.getAllUtilisateurs);
router.get("/:utilisateurId", utilisateurController.getUtilisateurById);
router.post("/", utilisateurController.createUtilisateur);
router.put("/:utilisateurId", utilisateurController.updateUtilisateur);
router.delete("/:utilisateurId", utilisateurController.deleteUtilisateur);

export default router;
