import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";
import crypto, {verify} from "crypto";
import nodemailer from "nodemailer";
import HTMLRecoveryEmail from "../utils/sendMailRecovery.js"
import {config} from "../../config.js"
import profesoresModel from "../models/profesores.js"

const recoveryPasswordProfesoresController = {};

recoveryPasswordProfesoresController.requestCode = async (req, res)=>{
    try{
        const {email}=req.body;

        const userFound = await profesoresModel.findOne({email})

        if(!userFound){
            return res.status(404).json({message:"user not found"})
        }

        const randomCode = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {email, randomCode, userType:"profesor", verified: false},
            config.JWT.secret,
            {expiresIn:"15m"}
        );

        res.cookie("recoveryCookie", token, {maxAge: 15*60*1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth:{
                user: config.email.user_email,
                pass: config.email.user_password
            }
        })

        const mailOptions = {
            from: config.email.user_email,
            to:email,
            subject: "codigo de recuperación",
            text:"el codigo expira en 15 minutos",
            html: HTMLRecoveryEmail(randomCode)
        };

        transporter.sendMail(mailOptions, (error, info)=>{
            if(error){
                console.log("error " + error)
                return res.status(500).json({message: "error sending email"})
            }
            return res.status(200).json({message:"email sent"})
        })
        
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

recoveryPasswordProfesoresController.verifyCode=async(req, res)=>{
    try{
        const {code} = req.body;

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        if(code !== decoded.randomCode){
            return res.status(400).json({message:"invalid code"})
        }

        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "profesor", verified:true},
            config.JWT.secret,
            {expiresIn:"15m"},
        )

        res.cookie("recoveryCookie", newToken, {maxAge: 15*60*1000})
        
        return res.status(200).json({message:"codigo verificado correctamente"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

recoveryPasswordProfesoresController.newPassword = async (req, res)=>{
    try{
        const {newPassword, confirmPassword} =req.body;
        if(newPassword !== confirmPassword){
            return res.status(400).json({message:"la contraseña no es correcta"})
        }

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if(!decoded.verified){
            return res.status(400).json({message:"el codigo no está verificado"})
        }
        
        const passwordHash = await bcrypt.hash(newPassword, 10);
        
        await profesoresModel.findOneAndUpdate(
            {email: decoded.email},
            {password: passwordHash},
            {new: true},
        )

        res.clearCookie("recoveryCookie");

        return res.status(200).json({message:"la contraseña ha sido cambiada correctamente"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default recoveryPasswordProfesoresController;