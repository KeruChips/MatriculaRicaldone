import express from "express";
import materiasController from "../controllers/materiasController.js"

const router = express.Router();

router.route("/")
    .post(materiasController.insertMateria)
    .get(materiasController.getMateria);

router.route("/:id")
    .put(materiasController.updateMateria)
    .delete(materiasController.deleteMateria);

export default router;