import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const createEndUser = async(req, res)=>{
    try{
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message: "All fields are required",
            })
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message: "User already exists",
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name, email, password: hashedPassword, role: "END_USER",

            organizationId: req.user.organizationId,
        })

        return res.status(200).json({
            message: "End user created successfully",

            user:{
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId,
            }
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}