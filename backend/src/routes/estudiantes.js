import express from "express";
import estudiantesController from "../controllers/estudiantesController.js"

const router = express.Router();

router.route("/")
    .get(estudiantesController.getEstudiantes);

router.route("/:id")
    .put(estudiantesController.updateEstudiante)
    .delete(estudiantesController.deleteEstudiante);

export default router;