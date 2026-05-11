import materiasModel from "../models/materias.js"

const materiasController= {};

//INSERT
materiasController.insertMateria = async (req, res)=>{
    const{subjectName, teacher_id, isAvailable}=req.body

    const newMateria = new materiasModel({
        subjectName, teacher_id, isAvailable
    })
    
    await newMateria.save();
    return res.status(200).json({message:"materia agregada"})
}

//SELECT
materiasController.getMateria = async (req, res)=>{
    try{
        const materia = await materiasModel.find();
        return res.status(200).json(materia);
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
materiasController.deleteMateria = async (req, res)=>{
    try{
        await materiasModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({message:"materia eliminada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
materiasController.updateMateria = async (req, res)=>{
    try{
        let{
            subjectName, teacher_id, isAvailable
        }=req.body;

        //Validaciones
        subjectName= subjectName?.trim();

        //Valores requeridos
        if(!subjectName){
            return res.status(400).json({message: "campos requeridos"})
        }

        const materiasUpdated = await materiasModel.findByIdAndUpdate(req.params.id,
            {
                subjectName, teacher_id, isAvailable
            },
            {new: true}
        );

        if(!materiasUpdated){
            return res.status(404).json({message: "materia no encontrada"})
        }
        return res.status(200).json({message: "materia actualizada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default materiasController;