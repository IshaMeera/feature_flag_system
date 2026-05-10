import FeatureFlag from "../models/FeatureFlag.js";

export const createFeatureFlag = async(req, res)=>{
    try{
        const {featureKey, enabled} = req.body;

        if(!featureKey){
            return res.status(400).json({
                message: "Feature Key is required",
            })
        }

        const featureFlag = await FeatureFlag.create({
            organizationId: req.user.organizationId,
            featureKey: featureKey.trim(),
            enabled: enabled ?? false,
            createdBy: req.user.id,
        })

        return res.status(201).json({
            message: "Feature flag created successfully",
            featureFlag,
        })
    }catch(err){
        //duplicate feature key handling
        if(err.code === 11000){
            return res.status(400).json({
                message: "Feature key already exists",
            })
        }
        return res.status(500).json({
            message: err.message,   
        })
    }
}

export const getFeatureFlag = async(req, res)=>{
    try{
        const features = await FeatureFlag.find({
            organizationId: req.user.organizationId,
        }).sort({
            createdAt: -1,
        });

        return res.status(200).json({
            features,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}

export const updateFeatureFlag = async(req, res)=>{
    try{
        const {enabled} = req.body;

        const featureFlag = await FeatureFlag.findOne({
            _id: req.params.id,
            organizationId: req.user.organizationId,
        })
        if(!featureFlag){
            return res.status(400).json({
                message: "Feature flag not found",
            })
        }

        featureFlag.enabled = enabled;

        await featureFlag.save();

        return res.status(200).json({
            message: "Feature flag created successfully",
            featureFlag,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}

export const deleteFeatureFlag = async(req, res)=>{
    try{
        const featureFlag = await FeatureFlag.findOneAndDelete({
            _id: req.params.id,
            organizationId: req.user.organizationId,
        })

        if(!featureFlag){
            return res.status(404).json({
                message: "Feature flag not found",
            })
        }
        return res.status(200).json({
            message: "Feature flag deleted successfully",
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}

export const checkFeatureFlag = async(req, res) => {
    try{
        const {featureKey} = req.body;

        if(!featureKey){
            return res.status(400).json({
                message: "Feature key is required",
            })
        }

        const featureFlag = await FeatureFlag.findOne({
            organizationId: req.user.organizationId,
            featureKey: featureKey.trim(),
        });

        if(!featureKey){
            return res.status(200).json({
                enabled: false,
            })
        }

        return res.status(200).json({
            enabled: featureFlag.enabled,
        })
    }catch(err){
        return res.status(500).json({
            message: err.message,
        })
    }
}