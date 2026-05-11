import express from "express";
import recoveryPasswordProfesores from "../controllers/recoveryPasswordProfesoresController.js"

const router = express.Router();

router.route("/requestCode").post(recoveryPasswordProfesores.requestCode)
router.route("/verifyCode").post(recoveryPasswordProfesores.verifyCode)
router.route("/newPassword").post(recoveryPasswordProfesores.newPassword);

export default router;