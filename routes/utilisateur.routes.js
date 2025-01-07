const express = require("express");
const router = require("express").Router();
const UtilisateurController = require("../controllers/utilisateur.controller");

router.get("/", UtilisateurController.getAllUtilisateurs);
router.get("/:utilisateurId", UtilisateurController.getUtilisateurById);
router.post("/", UtilisateurController.createUtilisateur);
router.put("/:utilisateurId", UtilisateurController.updateUtilisateur);
router.delete("/:utilisateurId", UtilisateurController.deleteUtilisateur);

module.exports = router;
