import express from "express";

import { createEndUser } from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRole from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, authorizeRole("ORG_ADMIN"), createEndUser);

export default router;