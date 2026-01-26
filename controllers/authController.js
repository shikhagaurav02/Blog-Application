import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser=async(req,res)=>{
    const{name,email,password}=req.body;

    try {
        const userExits=await User.findOne({email});
        if(userExits){
            return res.status(400).json({message:"user already exists"});
        }

        const salt= await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password,salt);

        const user=await User.create({
            name,
            email,
            password:hashedPassword
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};

export const loginUser=async(req,res)=>{
    const{email,password}=req.body;
    try {
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"invalid credentials"});

        }
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({message:"invalid credentials"});
        }
        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );
        res.json({
            token,
            user:{
                id: user._id,
                name:user.name,
                email:user.email
            }
        });
    } catch (error) {
        res.status(500).json({message:error.message});
    }
};