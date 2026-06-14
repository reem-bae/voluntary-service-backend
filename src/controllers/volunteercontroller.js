import Volunteerapplication from "../models/Volunteerapplication.js";
import Activity from "../models/Activity.js";

export const applyVolunteer = async (req, res) => {
  try {
    const { activityId } = req.body;

    if (!activityId) {
      return res.status(400).json({ message: "Activity ID required" });
    }

const existingApplication = await Volunteerapplication.findOne({
      user: req.user._id,
      activity: activityId
    });

    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this activity." });
    }

    const application = await Volunteerapplication.create({
      user: req.user._id,
      activity: activityId,
      status: "Approved",
    });

await Activity.findByIdAndUpdate(activityId, { 
      $inc: { currentVolunteers: 1 } 
    });

    res.status(201).json({message: "Application submitted successfully!", application});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};