import express from "express";
import { createProject, deleteProject, getProjects } from "../controllers/projectcontroller.js";
import { protect, admin } from "../middleware/authmiddleware.js";
import { getProjectById, getAllProjects } from "../controllers/projectcontroller.js";
import upload from "../middleware/uploadmiddleware.js";
const router = express.Router();

router.get("/all", getAllProjects);
router.get("/", getProjects);
router.get("/:id", getProjectById);
router.post("/",protect,admin, upload.single("image"), createProject);
router.delete("/:id", protect, admin, deleteProject);
export default router;
