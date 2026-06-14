import express from "express";
import { applyVolunteer } from "../controllers/volunteercontroller.js";
import { protect } from "../middleware/authmiddleware.js";
import { getMyVolunteerActivities } from "../controllers/usercontroller.js";
const router = express.Router();

router.post("/apply", protect, applyVolunteer);
router.get("/my-application", protect, getMyVolunteerActivities);
export default router;
