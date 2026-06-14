import mongoose from "mongoose";

const volunteerApplicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    activity: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Activity",
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("VolunteerApplication", volunteerApplicationSchema);
