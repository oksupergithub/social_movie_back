import express from "express";
import authController from "../controllers/auth.controller.js";
import authMiddleware from "../services/auth.middleware.js";

const router = express.Router();
router.post("/inscription", authController.inscription);
router.post(
  "/connexion",
  authMiddleware.verifierToken,
  authController.connexion
);

export default router;
