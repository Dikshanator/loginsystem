import {SendverificationCode} from "../middleware/email.js"
import Usermodel from "../models/User.js";
import bcrypt from "bcrypt";
const register=async(req,res)=>{
    try {
        const{email,password,name}=req.body;
        if(!email || !password || !name){
            return res.status(400).json({success:false, message:"All fields are required"});
        }
        const ExistsUser=await Usermodel.findOne({email});
        if(ExistsUser){
            return res.status(400).json({success:false, message:"User already exists"});
        }
        const verificationCode=Math.floor(100000 + Math.random() * 900000).toString();
        const hashedPassword=await bcrypt.hashSync(password,10);
        const user= new Usermodel({
            email,
            password: hashedPassword,
            name,
            verificationCode
        });
     await user.save();
     await SendverificationCode(user.email, user.verificationCode);
    return res.status(200).json({success:true, message:"User registered successfully"});
   
         } catch (error) {  
         await user.save();
    return res.status(500).json({success:true, message:"User registered successfully"});
    }
}

export {register}