import { Schema, model } from "mongoose";

const fileSchema = new Schema({
    filename:{
        type: String,
        trim: true,
        required: true,
        lowercase: true
    },
    path:{
        type: String,
        trim: true,
        required: true,
        lowercase: true
    },
    type:{
        type: String,
        trim: true,
        required: true,
        lowercase: true
    },
    size:{
        type: Number,
        required: true
    }
},{timestamps:true})
export const fileModel = model('File', fileSchema)