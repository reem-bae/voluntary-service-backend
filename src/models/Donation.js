
import mongoose from "mongoose";
const donationSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null,
        },
       
        amount: { type: Number, required: true },
        paymentMethod: { type: [String], required: true },
        project: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            required: true,
        },
    },
    { timestamps: true }
);

const Donation = mongoose.model("Donation", donationSchema);
export default Donation;
