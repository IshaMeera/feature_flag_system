import mongoose from "mongoose";
import Organization from "../models/Organization.js";

const featureFlagSchema = new mongoose.Schema({
    organizationId:{type: mongoose.Schema.Types.ObjectId, ref: "Organization", required: true},
    featureKey: {type: String, required: true, trim: true},
    enabled: {type: Boolean, default: false},
    createdBy: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
},
{
    timestamps: true,
});

//prevent duplicate feature keys within same org

featureFlagSchema.index(
    {organizationId: 1, featureKey: 1},
    {unique: true}
)

const FeatureFlag = mongoose.model("FeatureFlag", featureFlagSchema);
export default FeatureFlag;