import estudiantesModel from "../models/estudiantes.js"

const estudiantesController= {};

//SELECT
estudiantesController.getEstudiantes = async (req, res)=>{
    try{
        const estudiantes = await estudiantesModel.find();
        return res.status(200).json(estudiantes);
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
estudiantesController.deleteEstudiante = async (res, req)=>{
    try{
        await estudiantesModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({message:"Estudiante eliminado"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
estudiantesController.updateEstudiante = async (req, res)=>{
    try{
        let{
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
        }=req.body;

        //Validaciones
        name= name?.trim();
        password= password?.trim();

        //Valores requeridos
        if(!name || !email || !password){
            return res.status(400).json({message: "campos requeridos"})
        }

        //Validacion BirthDate
        if(birthDate > new Date() || birthDate < new Date ("1901-01-01")){
            return res.status(400).json({message:"Fecha invalida"})
        }

        const estudianteUpdated = await estudiantesModel.findByIdAndUpdate(req.params.id,
            {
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
            },
            {new: true}
        );

        if(!estudianteUpdated){
            return res.status(404).json({message: "estudiante no encontrado"})
        }
        return res.status(200).json({message: "estudiante actualizado"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default estudiantesController;