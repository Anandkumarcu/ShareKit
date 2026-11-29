import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB_URL)

import express from 'express'
import {v4 as uniqueId} from 'uuid'
import multer from 'multer'
const storage = multer.diskStorage({
    destination: (req,file,next)=>{
        next(null, 'files/')
    },
    filename: (req,file,next)=>{
      const namArr = file.originalname.split(".")  
      const ext = namArr.pop()
    //   const name = uniqueId()+ '.'+ext
    const name = `${uniqueId()}.${ext}`
    next(null,name)
    }
})
const upload = multer({storage: storage})
import { Login, Signup } from './controller/user.controller.js'
import { createFile, deleteFiles, fetchFiles } from './controller/file.controller.js'
const app = express()
app.listen(process.env.PORT)

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(express.static('view'))

app.post('/signup', Signup)
app.post('/login', Login)
app.post('/file', upload.single('file'),createFile)
app.get('/file',fetchFiles)
app.delete('/file/:id',deleteFiles)

