import { Router } from "express";
import { downloadResume } from "../controllers/resume.controller.js";

const router = Router();
router.get("/", downloadResume);
export default router;
