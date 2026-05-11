import profesoresModel from "../models/profesores.js";
import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import {config} from "../../config.js"

const loginProfesoresController = {};

loginProfesoresController.login = async (req, res)=>{
    const {email, password} = req.body

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(!email || !emailRegex.test(email)){
        return res.status(400).json({message:"correo invalido"})
    }

    try{
        const profesorFound = await profesoresModel.findOne({email})
        
        if(!profesorFound){
            return res.status(400).json({message: "profesor no encontrado"})
        }

        if(profesorFound.timeOut && profesorFound.timeOut > Date.now()){
            return res.status(403).json({message:"cuenta bloqueada"})
        }

        const isMatch = await bcrypt.compare(password, profesorFound.password);

        if(!isMatch){
            profesorFound.loginAttemps=(profesorFound.loginAttemps || 0) + 1
            
            return res.status(401).json({message:"contraseña incorrecta"});
        }

        if(profesorFound.loginAttemps >= 5){
            profesorFound.timeOut = Date.now()+5*60*1000;
            profesorFound.loginAttemps = 0

            await profesorFound.save();

            return res.status(403).json({message:"cuenta bloqueada por intentos fallidos"})
        }

        await profesorFound.save();

        profesorFound.loginAttemps = 0;
        profesorFound.timeOut = null;

        const token = jsonwebtoken.sign(
            {id: profesorFound._id, userType: "profesor"},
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

export default loginProfesoresController;