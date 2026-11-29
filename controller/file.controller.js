import { fileModel } from "../model/file.model.js"
import fs from 'fs'
import path from 'path'

export const createFile = async(req,res)=>{
   try{
        const file = req.file
        if(!file)
            return res.status(400).json({message: 'File is required'})

        const payload = {
            path:(file.destination, file.filename),
            filename: file.filename,
            type: file.mimetype.split('/')[0],
            size: file.size
        }
       const newFile = await fileModel.create(payload)
       res.status(200).json(newFile)
   }
   catch(err){
    res.status(500).json({message: err.message})
   }
}

export const fetchFiles = async(req,res)=>{
    try{
        const files = await fileModel.find()
        res.status(200).json(files)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

export const deleteFiles = async(req,res)=>{
    try{
        const {id} = req.params
        const files = await fileModel.findByIdAndDelete(id)

        if(!files)
            return res.status(404).json({message: 'File Not Found'})
            
        fs.unlinkSync(files.path)
        res.status(200).json(files)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}
