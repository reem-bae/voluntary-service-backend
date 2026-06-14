import Donation from "../models/Donation.js";
import Project from "../models/Project.js";

export const createDonation = async (req, res) => {
  try {
    const { project, amount, paymentMethod } = req.body;

    if (!project || !amount || !paymentMethod) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const donation = await Donation.create({
      project,
      amount: Number(amount),
      paymentMethod,
      user: req.user ? req.user._id : null,
    });

    const updatedProject = await Project.findByIdAndUpdate(
      project, 
      { $inc: { raisedAmount: Number(amount) } }, 
      { new: true }
    );
    if (updatedProject) {
      console.log("Updated Project Raised Amount:", updatedProject.raisedAmount);
    } else {
       return res.status(404).json({ message: "Project not found" });
    }
    res.status(201).json({
      donation,
      updatedProject
    });

  } catch (error) {
    console.error("Donation Error:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate("user", "name email")
      .populate("project", "title");

    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch donations" });
  }
};



