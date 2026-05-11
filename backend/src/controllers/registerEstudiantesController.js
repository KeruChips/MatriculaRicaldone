import nodemailer from "nodemailer"
import crypto, { randomBytes } from "crypto"
import jsonwebtoken from "jsonwebtoken"
import bcryptjs from "bcryptjs";

import estudiantesModel from "../models/estudiantes.js"
import {config} from "../../config.js"

const registerEstudianteController = {};

registerEstudianteController.register = async (req, res) => {
    const{
                name,
                lastName,
                email,
                password,
                birthDate,
                specialtyId,
                carnet,
                phone,
                isVerified,
                loginAttemps,
                timeOut  
    } = req.body;

    try{
        const existEstudiante = await estudiantesModel.findOne({email});
        if(existEstudiante){
            return res.status(400).json({message: "el estudiante ya existe"})
        }

        const passwordHashed = await bcryptjs.hash(password, 10);

        const randomNumber = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {
                randomNumber,
                name,
                lastName,
                email,
                password: passwordHashed,
                birthDate,
                specialtyId,
                carnet,
                phone,
                isVerified,
                loginAttemps,
                timeOut  
            },
            config.JWT.secret,
            {expiresIn: "15m"},
        );

        res.cookie("registrationCookie", token, {maxAge: 15*60*1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta, utiliza este codigo " + randomNumber + " expira en 15 minutos."
        }

        transporter.sendMail(mailOptions, (error, info)=>{
            if(error){
                console.log("error" +  error);
                return res.status(500).json({messsage: "Error sending email"});
            }
            return res.status(200).json({message:"email enviado"})
        });

    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

registerEstudianteController.verifyCode = async (req, res)=>{
    try{
        const {verificationCodeRequest} = req.body;

        const token = req.cookies.registrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret)
        
        const{
                randomNumber:storedCode,
                name,
                lastName,
                email,
                password:passwordHashed,
                birthDate,
                specialtyId,
                carnet,
                phone,
                isVerified,
                loginAttemps,
                timeOut 
        }=decoded

        if(verificationCodeRequest != storedCode){
            return res.status(400).json({message:"codigo invalido"})
        };

        const newEstudiante = new estudiantesModel({
                name,
                lastName,
                email,
                password:passwordHashed,
                birthDate,
                specialtyId,
                carnet,
                phone,
                isVerified: true,
        });

        await newEstudiante.save();

        res.clearCookie("registrationCookie");

        return res.status(200).json({message: "estudiante registrado"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default registerEstudianteController;