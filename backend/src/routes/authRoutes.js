import express from "express";
import { signup, login, getOrganizationsForSignup } from "../controllers/authController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/organizations", getOrganizationsForSignup);

export default router;