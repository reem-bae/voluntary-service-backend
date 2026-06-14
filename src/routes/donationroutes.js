import express from "express";
import { createDonation, getAllDonations} from "../controllers/donationcontroller.js";
import { admin, optionalProtect, protect } from "../middleware/authmiddleware.js";

const donationrouter = express.Router();
donationrouter.post("/",optionalProtect, createDonation); 
donationrouter.get("/admin",protect, admin, getAllDonations);

export default donationrouter;
