import express from "express";
import TMDBController from "../controllers/TMDB.controller.js";
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: TMDB
 *   description: Interactions avec l'API TMDB
 */

/**
 * @swagger
 * /api/TMDB/chercherFilms:
 *   get:
 *     summary: Recherche des films dans TMDB
 *     tags: [TMDB]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Terme de recherche
 *     responses:
 *       200:
 *         description: Liste des films correspondants
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       title:
 *                         type: string
 *                       overview:
 *                         type: string
 */
router.get("/chercherFilms", TMDBController.chercherFilms);

/**
 * @swagger
 * /api/TMDB/chercherFilms/{filmId}:
 *   get:
 *     summary: Récupère les détails d'un film spécifique
 *     tags: [TMDB]
 *     parameters:
 *       - in: path
 *         name: filmId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID du film TMDB
 *     responses:
 *       200:
 *         description: Détails du film
 *       404:
 *         description: Film non trouvé
 */
router.get("/chercherFilms/:filmId", TMDBController.chercherFilmDetails);

export default router;
