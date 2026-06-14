import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, },
    category: {type: String,enum: ["All", "Health", "Education", "Enviroment", "Community"]},
    shortDescription: { type: String, required: true, },
    fullDescription: {type: String},
    goalAmount: { type: Number,required: true, },
    raisedAmount: { type: Number, default: 0, },
    volunteersRequired: {type: Number,default: 0},
    skillsRequired: {type: String, },
    status: { type: String, enum: ["active", "completed"], default: "active", },
    image: { type: String , default: null} },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
