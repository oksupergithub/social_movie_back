const express = require("express");
const router = require("express").Router();
const utilisateurController = require("../controllers/utilisateur.controller");

router.get("/", utilisateurController.getAllUtilisateurs);
router.get("/:utilisateurId", utilisateurController.getUtilisateurById);
router.post("/", utilisateurController.createUtilisateur);
router.put("/:utilisateurId", utilisateurController.updateUtilisateur);
router.delete("/:utilisateurId", utilisateurController.deleteUtilisateur);

module.exports = router;
