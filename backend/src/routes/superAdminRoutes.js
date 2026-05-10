import express from "express";

import { superAdminLogin, createOrganization, getOrganizations } from "../controllers/superAdminController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRole from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/adminlogin", superAdminLogin);

router.post("/create-org", authMiddleware, authorizeRole("SUPER_ADMIN"), createOrganization);

router.get("/get-orgs", authMiddleware, authorizeRole("SUPER_ADMIN"), getOrganizations);

export default router;