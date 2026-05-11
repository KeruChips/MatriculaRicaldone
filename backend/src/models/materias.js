import mongoose, {Schema, model} from "mongoose"

const materiasSchema = new Schema({
    subjectName:{
        type: String
    },
    teacher_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "profesores"
    },
    isAvailable:{
        type: Boolean,
    }
},{
    timeStamps: true,
    strict: false
});

export default model ("materias", materiasSchema);