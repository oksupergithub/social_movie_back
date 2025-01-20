import express from "express";
import listeFilmController from "../controllers/listeFilm.controller.js";
import authMiddleware from "../services/auth.middleware.js";
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Listes de Films
 *   description: Gestion des listes de films des utilisateurs
 */

/**
 * @swagger
 * /api/listeFilms:
 *   get:
 *     summary: Récupère toutes les listes de films
 *     tags: [Listes de Films]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Liste de toutes les listes de films
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   nom:
 *                     type: string
 *                   description:
 *                     type: string
 *                   utilisateurId:
 *                     type: string
 *                   films:
 *                     type: array
 *       401:
 *         description: Non authentifié
 */
router.get(
  "/",
  authMiddleware.verifierToken,
  listeFilmController.getAllListeFilms
);

/**
 * @swagger
 * /api/listeFilms/{listeFilmId}:
 *   get:
 *     summary: Récupère une liste de films par son ID
 *     tags: [Listes de Films]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: listeFilmId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la liste de films
 *     responses:
 *       200:
 *         description: Détails de la liste de films
 *       404:
 *         description: Liste non trouvée
 */
router.get(
  "/:listeFilmId/",
  authMiddleware.verifierToken,
  listeFilmController.getListeFilmById
);

/**
 * @swagger
 * /api/listeFilms:
 *   post:
 *     summary: Crée une nouvelle liste de films
 *     tags: [Listes de Films]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nom
 *             properties:
 *               nom:
 *                 type: string
 *               description:
 *                 type: string
 *               films:
 *                 type: array
 *     responses:
 *       201:
 *         description: Liste créée avec succès
 *       400:
 *         description: Données invalides
 */
router.post(
  "/",
  authMiddleware.verifierToken,
  listeFilmController.createListeFilm
);

/**
 * @swagger
 * /api/listeFilms/{listeFilmId}/cloner:
 *   post:
 *     summary: Clone une liste de films existante
 *     tags: [Listes de Films]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: path
 *         name: listeFilmId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       201:
 *         description: Liste clonée avec succès
 *       404:
 *         description: Liste source non trouvée
 */
router.post(
  "/:listeFilmId/cloner",
  authMiddleware.verifierToken,
  listeFilmController.clonerListeFilm
);

export default router;
