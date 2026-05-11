import estudiantesModel from "../models/estudiantes.js";
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import {config} from "../../config.js"

const loginEstudiantesController = {};

loginEstudiantesController.login = async (req, res)=>{
    const {email, password} = req.body

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(!email || !emailRegex.test(email)){
        return res.status(400).json({message:"correo invalido"})
    }

    try{
        const estudianteFound = await estudiantesModel.findOne({email})
        
        if(!estudianteFound){
            return res.status(400).json({message: "Estudiante no encontrado"})
        }

        if(estudianteFound.timeOut && estudianteFound.timeOut > Date.now()){
            return res.status(403).json({message:"cuenta bloqueada"})
        }

        const isMatch = await bcrypt.compare(password, estudianteFound.password);

        if(!isMatch){
            estudianteFound.loginAttemps=(estudianteFound.loginAttemps || 0) + 1
            
            return res.status(401).json({message:"contraseña incorrecta"});
        }

        if(estudianteFound.loginAttemps >= 5){
            estudianteFound.timeOut = Date.now()+5*60*1000;
            estudianteFound.loginAttemps = 0

            await estudianteFound.save();

            return res.status(403).json({message:"cuenta bloqueada por intentos fallidos"})
        }

        await estudianteFound.save();

        estudianteFound.loginAttemps = 0;
        estudianteFound.timeOut = null;

        const token = jsonwebtoken.sign(
            {id: estudianteFound._id, userType: "estudiante"},
            config.JWT.secret,
            {expiresIn: "30d"}
        )

        res.cookie("authCookie", token);
        return res.status(200).json({message:"login exitoso"})
    }catch(error){
        console.log("error "+ error)
        return res.status(500).json({message:"Internal server error"})
    }
}

export default loginEstudiantesController;