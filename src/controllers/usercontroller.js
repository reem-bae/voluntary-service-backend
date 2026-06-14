import Volunteerapplication from "../models/Volunteerapplication.js";
import Donation from "../models/Donation.js";
import User from "../models/User.js";

export const getMyVolunteerActivities = async (req, res) => {
  try{
  const activities = await Volunteerapplication.find({
    user: req.user._id,
  }).populate("activity", "title date location");

  res.status(200).json(activities);
}catch (error) {
    res.status(500).json({ message: "Error fetching activities", error: error.message });
  }
};

export const getMyDonations = async (req, res) => {

 console.log("Searching donations for User ID:", req.user._id);
const donationsCount = await Donation.find({
 user: req.user._id,
}).populate("project", "title");

console.log("Found donations:", donationsCount.length);

 const totalDonated = await Donation.aggregate([
  { $match: { user: req.user._id } },
 { $group: { _id: null, total: { $sum: "$amount" } } },
 ]);

 res.json({
 donationsCount,
 totalDonated: totalDonated[0]?.total || 0,
 });
}; 

export const getUserDashboard = async (req, res) => {
  const volunteerCount = await VolunteerApplication.countDocuments({
    user: req.user._id,
  });
  const donationCount = await Donation.countDocuments({
    user: req.user._id,
  });
  const donationTotal = await Donation.aggregate([
    { $match: { user: req.user._id } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);
  res.json({
    volunteerCount,
    donationCount,
    totalDonated: donationTotal[0]?.total || 0,
  });
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password");
    
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (user.role === 'admin') {
      return res.status(403).json({ message: "Action denied: Admins cannot be deleted." });
    }

    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};