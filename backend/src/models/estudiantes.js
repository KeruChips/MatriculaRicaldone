import mongoose, {Schema, model} from "mongoose"

const estudiantesSchema = new Schema({
    name:{
        type: String
    },
    lastName:{
        type: String
    },
    email:{
        type: String
    },
    password:{
        type:String
    },
    birthDate:{
        type: Date
    },
    specialtyId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "especialidades"
    },
    carnet:{
        type: String
    },
    phone:{
        type: String
    },
    isVerified:{
        type: Boolean
    },
    loginAttemps:{
        type: Number
    },
    timeOut:{
        type: Date
    },
},{
    timeStamps: true,
    strict: false
});

export default model ("estudiantes", estudiantesSchema);