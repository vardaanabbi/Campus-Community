import { Router } from "express";
import { verifyAuth } from "../Controllers/authController.js";
import {
    requireAuth,
    requireVerifiedCollegeEmail,
} from "../Middlewares/authMiddleware.js";

const router = Router();

router.get("/verify", requireAuth, requireVerifiedCollegeEmail, verifyAuth);

export default router;
