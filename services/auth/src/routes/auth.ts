import express from "express";
import { forgotPassword, loginUser, registeredUser } from "../controllers/auth.js";
import uploadFile from "../middleware/multer.js";

const router = express.Router();

router.post("/register", uploadFile, registeredUser);
router.post("/login", loginUser);
router.post("/forgot", forgotPassword);

export default router;
 