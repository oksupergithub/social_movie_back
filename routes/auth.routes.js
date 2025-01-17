import express from "express";
import authController from "../controllers/auth.controller.js";

const router = express.Router();
router.post("/inscription", authController.inscription);
router.post("/connexion", authController.connexion);
router.post("/deconnexion", authController.deconnexion);
router.get("/verifier", authController.verifierToken);

export default router;
