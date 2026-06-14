import Activity from "../models/Activity.js"
export const getActivities = async (req, res) => {
  const activities = await Activity.find();
  res.json(activities);
};

export const createActivity = async (req, res) => {
  const activity = new Activity(req.body);
  const saved = await activity.save();
  res.status(201).json(saved);
};

export const deleteActivity = async (req, res) => {
  await Activity.findByIdAndDelete(req.params.id);
  res.json({ message: "Activity deleted" });
};

export const updateActivity = async (req, res) => {
  const activity = await Activity.findById(req.params.id);

  if (!activity) {
    return res.status(404).json({ message: "Activity not found" });
  }

  Object.assign(activity, req.body);
  const updated = await activity.save();

  res.json(updated);
};


// backend/controllers/activityController.js

export const getAllActivities = async (req, res) => {
  try {
    // Fetch all activities, sorted by newest first
    const activities = await Activity.find().sort({ createdAt: -1 });
    
    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch projects", error: error.message });
  }
};