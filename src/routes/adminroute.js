import express from "express";
const router = express.Router();
import { getAdminStats } from "../controllers/admincontroller.js";

router.get("/stats", getAdminStats);

export default router;