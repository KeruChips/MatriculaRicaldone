import mongoose, {Schema, model} from "mongoose"

const profesoresSchema = new Schema({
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
        type: String
    },
    phone: {
        type: String
    }, 
    hireDate:{
        type: Date
    },
    isActive:{
        type: Boolean
    },
    isVerified:{
        type: Boolean
    },
    loginAttemps:{
        type: Number
    },
    timeOut:{
        type: Date
    }
,
},{
    timeStamps: true,
    strict: false
});

export default model ("profesores", profesoresSchema);