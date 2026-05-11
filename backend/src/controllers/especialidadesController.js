import especialidadesModel from "../models/especialidades.js"

const especialidadesController= {};

//INSERT
especialidadesController.insertEspecialidad = async (req, res)=>{
    const{specialtyName, isAvailable}=req.body

    const newEspecialidad = new especialidadesModel({
        specialtyName,
        isAvailable
    })
    
    await newEspecialidad.save();
    return res.status(200).json({message:"especialidad agregada"})
}

//SELECT
especialidadesController.getEspecialidad = async (req, res)=>{
    try{
        const especialidad = await especialidadesModel.find();
        return res.status(200).json(especialidad);
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
especialidadesController.deleteEspecialidad = async (req, res)=>{
    try{
        await especialidadesModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({message:"especialidad eliminada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
especialidadesController.updateEspecialidad = async (req, res)=>{
    try{
        let{
            specialtyName,
            isAvailable
        }=req.body;

        //Validaciones
        specialtyName= specialtyName?.trim();

        //Valores requeridos
        if(!specialtyName){
            return res.status(400).json({message: "campos requeridos"})
        }

        const specialtyUpdated = await especialidadesModel.findByIdAndUpdate(req.params.id,
            {
                specialtyName,
                isAvailable
            },
            {new: true}
        );

        if(!specialtyUpdated){
            return res.status(404).json({message: "especialidad no encontrada"})
        }
        return res.status(200).json({message: "especialidad actualizada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default especialidadesController;