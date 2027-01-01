import { Router } from "express";
import {
    registerAuthProfile,
    verifyAuth,
} from "../Controllers/authController.js";
import {
    requireAuth,
    requireVerifiedCollegeEmail,
} from "../Middlewares/authMiddleware.js";

const router = Router();

router.get("/verify", requireAuth, requireVerifiedCollegeEmail, verifyAuth);
router.post("/register", requireAuth, requireVerifiedCollegeEmail, registerAuthProfile);

export default router;
