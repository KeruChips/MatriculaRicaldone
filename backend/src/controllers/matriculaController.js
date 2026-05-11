import matriculasModel from "../models/matriculas.js"

const matriculasController= {};

//INSERT
matriculasController.insertMatricula = async (req, res)=>{
    const{studentId, amount, paymentDate, method, status, referenceNumber}=req.body

    const newMatricula = new matriculasModel({
        studentId, amount, paymentDate, method, status, referenceNumber
    })
    
    await newMatricula.save();
    return res.status(200).json({message:"matricula agregada"})
}

//SELECT
matriculasController.getMatricula = async (req, res)=>{
    try{
        const matricula = await matriculasModel.find();
        return res.status(200).json(matricula);
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//DELETE
matriculasController.deleteMatricula = async (req, res)=>{
    try{
        await matriculasModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({message:"matricula eliminada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

//UPDATE
matriculasController.updateMatricula = async (req, res)=>{
    try{
        let{
            studentId, amount, paymentDate, method, status, referenceNumber
        }=req.body;

        const matriculasUpdated = await matriculasModel.findByIdAndUpdate(req.params.id,
            {
                studentId, amount, paymentDate, method, status, referenceNumber
            },
            {new: true}
        );

        if(!matriculasUpdated){
            return res.status(404).json({message: "matricula no encontrada"})
        }
        return res.status(200).json({message: "matricula actualizada"})
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default matriculasController;