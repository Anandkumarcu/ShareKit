import {Schema, model} from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new Schema({
    fullname:{
        type: String,
        trim: true,
        required: true,
        lowercase: true
    },
    mobile:{
        type: String,
        trim: true,
        required: true
    },
    email:{
        type: String,
        trim: true,
        required: true,
        lowercase: true,
        match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please enter a valid email address'
        ]
    },
    password:{
        type: String,
        required: true,
        trim: true
    }
},{timestamps:true})

userSchema.pre('save', async function(){
  const count =  await model('User').countDocuments({email: this.email})

  if(count > 0 ){
    throw new Error('E-mail Already Exist |')
  }
})
userSchema.pre('save', async function(){
   const count =  await model('User').countDocuments({mobile: this.mobile})

   if(count > 0 ){
    throw new Error('Mobile Number Already Exist |')
   }
})
userSchema.pre('save', async function () {
  const encryptedPassword = await bcrypt.hash(String(this.password), 12);
  this.password = encryptedPassword;
})
export const userModel = model('User',userSchema)
