import Project from "../models/Project.js";

 export const createProject = async (req, res) => {
  try {
    const { title, shortDescription, goalAmount, ...rest } = req.body;

    if (!title || !shortDescription || !goalAmount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const project = await Project.create({
      title,
      shortDescription,
      goalAmount: Number(goalAmount),
      category: req.body.category,
      fullDescription: req.body.fullDescription,
      volunteersRequired: req.body.volunteersRequired,
      skillsRequired: req.body.skillsRequired,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    console.log("PROJECT SAVED:", project._id); 

    res.status(201).json(project);
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({ message: error.message });
  }
};


export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch projects", error: error.message });
  }
};