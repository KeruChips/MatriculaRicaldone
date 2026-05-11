import express from "express";
import especialidadesController from "../controllers/especialidadesController.js"

const router = express.Router();

router.route("/")
    .post(especialidadesController.insertEspecialidad)
    .get(especialidadesController.getEspecialidad);

router.route("/:id")
    .put(especialidadesController.updateEspecialidad)
    .delete(especialidadesController.deleteEspecialidad);

export default router;