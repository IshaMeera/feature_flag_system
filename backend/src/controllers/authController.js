import Organization from "../models/Organization.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

export const signup = async(req, res) =>{
    try{
        const {name, email, password, organizationId} = req.body;

        if(!name || !email || !password || !organizationId){
            return res.status(400).json({
                message: "All fields are required",
            })
        }

        const organization = await Organization.findById(organizationId);

        if(!organization){
            return res.status(400).json({
                message: "Organization not found",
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
            name, email, password: hashedPassword, role: "ORG_ADMIN", organizationId,
        })

        const token = generateToken({
            id: user._id,
            role: user.role,
            organizationId: user.organizationId,
        })

        res.status(201).json({
            message: "Signup Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId,
            }
        })
    }catch(error){
        res.status(500).json({
            message: error.message,
        })
    }
}

export const login = async(req, res)=>{
    try{
        const {email, password} = req.body

        if(!email || !password){
            return res.status(400).json({
                message: "Email n password required",
            })
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(401).json({
                message: "Invalid Credentials, user not found",
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Credentials, incorrect password"
            })
        }

        const token = generateToken({
            id: user._id,
            role: user.role,
            organizationId: user.organizationId,
        })

        return res.status(200).json({
            message: "Login sucessful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                organizationId: user.organizationId,
            }
        })
    }catch(err){
        res.status(500).json({
            message: err.message,
        })
    }
}

export const getOrganizationsForSignup = async(req, res)=>{
    try{
        const organizations = await Organization.find({},{name: 1}).sort({createdAt: -1});
        return res.status(200).json({
            organizations,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}