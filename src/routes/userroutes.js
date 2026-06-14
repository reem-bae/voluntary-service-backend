import express from "express"
import { getMyVolunteerActivities, getMyDonations, getUserDashboard } from "../controllers/usercontroller.js"
import { protect, admin } from "../middleware/authmiddleware.js";
import { getUsers, deleteUser } from "../controllers/usercontroller.js";
import { applyVolunteer } from "../controllers/volunteercontroller.js";



const router = express.Router();
router.get("/all", protect, admin, getUsers);
router.get("/my/activities", protect, getMyVolunteerActivities);
router.get("/my/donations", protect, getMyDonations);
router.get("/my/dashboard", protect, getUserDashboard);
router.delete("/:id", protect, admin, deleteUser);
router.post("/apply-volunteer", protect, applyVolunteer);
export default router;