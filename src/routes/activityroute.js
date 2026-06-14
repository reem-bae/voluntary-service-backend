import express from "express";
import { getActivities,getAllActivities, createActivity, deleteActivity, updateActivity } from "../controllers/activitycontroller.js";
import { protect, admin } from "../middleware/authmiddleware.js";

const router = express.Router();

router.get("/", getActivities);
router.post("/", protect, admin, createActivity);
router.delete("/:id", protect, admin, deleteActivity);
router.put("/:id", protect, admin, updateActivity);
router.get("/all", getAllActivities);
export default router;