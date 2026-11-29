import { userModel } from "../model/user.model.js";
import bcrypt from 'bcrypt'

export const Signup = async(req,res)=>{
    try{
        const data = req.body
        const newUser = await userModel.create(data)
        res.status(200).json({
            message: 'SignUp Success'
        })
    }
    catch(err){
        res.status(500).json({
            message: err.message
        })
    }
}

export const Login = async(req,res)=>{
    const {email,password} = req.body
    
    const user = await userModel.findOne({email:email})
    if(!user)
        return res.status(404).json({message: 'User Not Found'})

    const Islogin = bcrypt.compareSync(password,user.password)
    if(!Islogin)
        return res.status(401).json({message: 'Incorrect Password'})
    res.status(200).json({message: 'Login Success'})
    
}