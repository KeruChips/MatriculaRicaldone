import profesoresModel from "../models/profesores.js"

const profesoresController = {};

//SELECT
profesoresController.getProfesores = async (req, res)=>{
    try{
        const profesores = await profesoresModel.find();
        return res.status(200).json(profesores);
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
profesoresController.deleteProfesores = async (res, req)=>{
    try{
        await profesoresModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({message:"profesor eliminado"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
profesoresController.updateProfesores = async (req, res)=>{
    try{
        let{
            name,
            lastName,
            email,
            password,
            phone, 
            hireDate,
            isActive,
            isVerified,
            loginAttemps,
            timeOut
        }=req.body;

        //Validaciones
        name= name?.trim();
        password= password?.trim();

        const profesorUpdated = await profesoresModel.findByIdAndUpdate(req.params.id,
            {
                name,
                lastName,
                email,
                password,
                phone, 
                hireDate,
                isActive,
                isVerified,
                loginAttemps,
                timeOut
            },
            {new: true}
        );

        if(!profesorUpdated){
            return res.status(404).json({message: "profesor no encontrado"})
        }
        return res.status(200).json({message: "profesor actualizado"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default profesoresController;