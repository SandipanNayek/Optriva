import express from "express";
import { loginUser, registeredUser } from "../controllers/auth.js";
import uploadFile from "../middleware/multer.js";

const router = express.Router();

router.post("/register", uploadFile, registeredUser);
router.post("/login", uploadFile, loginUser);

export default router;