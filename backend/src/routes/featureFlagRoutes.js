import express from "express";
import { getFeatureFlag, updateFeatureFlag, deleteFeatureFlag, createFeatureFlag, checkFeatureFlag } from "../controllers/featureFlagController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRole from "../middleware/roleMiddleware.js";

const router = express.Router();

//protect all routes
router.use(authMiddleware);
router.post("/check", authorizeRole("END_USER"), checkFeatureFlag);

router.use(authorizeRole("ORG_ADMIN"));

router.post("/", createFeatureFlag);
router.get("/", getFeatureFlag);
router.patch("/:id", updateFeatureFlag);
router.delete("/:id", deleteFeatureFlag);

export default router;