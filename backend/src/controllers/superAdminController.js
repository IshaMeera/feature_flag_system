import Organization from "../models/Organization.js";
import generateToken from "../utils/generateToken.js";

export const superAdminLogin = async(req, res)=>{
    try{
        const {email, password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                message: "Email and password is required",
            })
        }

        if(email !== process.env.SUPER_ADMIN_EMAIL ||
            password != process.env.SUPER_ADMIN_PASSWORD
        ){
            return res.status(401).json({
                message: "Invalid credentials",
            })
        }
        const token = generateToken({role: "SUPER_ADMIN"});

        return res.status(200).json({
            message: "Super admin login successful",
            token,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}

export const createOrganization = async(req, res)=>{
    try{
        const {name} = req.body;

        if(!name){
            return res.status(400).json({
                message: "Organization name is required",
            })
        }

        const existingOrganization = await Organization.findOne({name});

        if(existingOrganization){
            return res.status(400).json({
                message: "Organization already exists",
            })
        }

        const organization = await Organization.create({
            name,
        })
        return res.status(201).json({
            message: "Organization created successfully",
            organization,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}

export const getOrganizations = async(req, res) => {
    try{
        const organizations = await Organization.find().sort({
            createdAt: -1,
        })
        return res.status(200).json({
            organizations,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}