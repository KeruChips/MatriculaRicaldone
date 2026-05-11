import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import estudianteRoutes from "./src/routes/estudiantes.js"
import registerEstudianteRoutes from "./src/routes/registerEstudiante.js"
import loginEstudianteRoutes from "./src/routes/loginEstudiantes.js"
import especialidadesRoutes from "./src/routes/especialidades.js"
import materiasRoutes from "./src/routes/materias.js"
import profesoresRoutes from "./src/routes/profesores.js"
import registerProfesoresRoutes from "./src/routes/registerProfesores.js"
import loginProfesoresRoutes from "./src/routes/loginProfesores.js"
import matriculasRoutes from "./src/routes/matriculas.js"
import logoutRoutes from "./src/routes/logout.js"
import recoveryPasswordEstudianteRoutes from "./src/routes/recoveryPasswordEstudiante.js";
import recoveryPasswordProfesoresRoutes from "./src/routes/recoveryPasswordProfesores.js";
import sendMailRecoveryRoutes from "./src/utils/sendMailRecovery.js"
const app = express();

app.use(
    cors({
        origin:["http://localhost:5173/", "http://localhost:5174"],
        credentials: true,
    })
)

app.use(cookieParser());
app.use(express.json());
app.use("/api/estudiantes", estudianteRoutes);
app.use("/api/registerEstudiantes", registerEstudianteRoutes);
app.use("/api/loginEstudiantes", loginEstudianteRoutes);
app.use("/api/especialidades", especialidadesRoutes);
app.use("/api/materias", materiasRoutes);
app.use("/api/profesores", profesoresRoutes);
app.use("/api/registerProfesores", registerProfesoresRoutes);
app.use("/api/loginProfesores", loginProfesoresRoutes);
app.use("/api/matriculas", matriculasRoutes);
app.use("/api/logout", logoutRoutes);
app.use("/api/recoveryPasswordEstudiantes", recoveryPasswordEstudianteRoutes);
app.use("/api/recoveryPasswordProfesores", recoveryPasswordProfesoresRoutes);

export default app;