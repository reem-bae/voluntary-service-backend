

import Activity from "../models/Activity.js";
import Donation from "../models/Donation.js";
import Project from "../models/Project.js";

export const getAdminStats = async (req, res) => {
  console.log("--- Dashboard API Hit ---");
  try {

    const totalDonations = await Donation.aggregate([
      { $group: { _id: null, total: { $sum: "$amount" } } }
    ]).catch(() => []);


    const projectCount = await Project.countDocuments().catch(() => 0);
    const activityCount = await Activity.countDocuments().catch(() => 0);
    const donationCount = await Donation.countDocuments().catch(() => 0)
    const donationsOverTime = await Donation.aggregate([
      { $group: { _id: { $month: "$createdAt" }, amount: { $sum: "$amount" } } },
      { $project: { month: "$_id", amount: 1 } },
      { $sort: { month: 1 } }
    ]).catch(() => []);

    const volunteersByActivity = await Activity.find({}, 'title currentVolunteers')
      .limit(5)
      .lean()
      .catch(() => []);

    const pieChartData = volunteersByActivity.map(act => ({
      project: act.title || "Untitled",
      count: Number(act.currentVolunteers) || 0
    }));

    const isAllZero = pieChartData.length === 0 || pieChartData.every(item => item.count === 0);

    const finalPieData = isAllZero
      ? [{ project: "No Data Yet", count: 1 }]
      : pieChartData;

    console.log("✅ Data Ready. Sending to Frontend.");


    res.status(200).json({
      stats: [
        {
          title: "Total Funds",
          count: (totalDonations && totalDonations.length > 0) ? totalDonations[0].total : 0,
          icon: "$"
        },
        { title: "Total projects", count: projectCount, icon: "📁" },
        { title: "Activities", count: activityCount, icon: "🔥" },
        { title: "Donation Count", count: donationCount, icon: "🎁" }
      ],
      donationsData: donationsOverTime.length > 0 ? donationsOverTime : [{ month: "N/A", amount: 0 }],
      volunteersData: finalPieData
    });

  } catch (err) {
    console.error(" Controller Error:", err.message);
    res.status(500).json({ message: err.message });
  }
};