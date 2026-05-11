import mongoose, {Schema, model} from "mongoose"

const matriculaSchema = new Schema({
    studentId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "profesores"
    },
    amount:{
        type: Number,
    },
    paymentDate:{
        type: Date,
    },
    method:{
        type: String
    },
    status:{
        type: Boolean
    },
    referenceNumber:{
        type: String
    }
},{
    timeStamps: true,
    strict: false
});

export default model ("matricula", matriculaSchema);