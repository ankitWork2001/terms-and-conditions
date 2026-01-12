import mongoose from 'mongoose';

const FormSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        required: true,
    },
    type:{
        type: String,
        enum:['delete account','delete information','other'],
        required: true,
    },
    description:{
        type: String,
    }
}, { timestamps: true });

const Form = mongoose.model('Form', FormSchema);

export default Form;