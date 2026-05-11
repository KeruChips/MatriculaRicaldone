import mongoose, {Schema, model} from "mongoose"

const especialidadesSchema = new Schema({
    specialtyName:{
        type: String
    },
    isAvailable:{
        type: Boolean,
    }
},{
    timeStamps: true,
    strict: false
});

export default model ("especialidades", especialidadesSchema);