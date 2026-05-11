import express from "express";
import matriculasController from "../controllers/matriculaController.js"

const router = express.Router();

router.route("/")
    .post(matriculasController.insertMatricula)
    .get(matriculasController.getMatricula);

router.route("/:id")
    .put(matriculasController.updateMatricula)
    .delete(matriculasController.deleteMatricula);

export default router;