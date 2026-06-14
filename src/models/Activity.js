import mongoose from "mongoose";

const activitySchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    currentVolunteers: { type: Number, default: 0 },
    maxVolunteers: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Activity", activitySchema);
