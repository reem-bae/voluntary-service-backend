import express from "express";
import path from "path"
import cors from "cors";
import authroutes from "./routes/authroutes.js";
import activityroute from "./routes/activityroute.js";
import donationrouter from "./routes/donationroutes.js";
import projectroute from "./routes/projectroutes.js";
import userroute from "./routes/userroutes.js"
import volunteerroute from "./routes/volunteerroute.js"
import adminroute from "./routes/adminroute.js"
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/api/auth", authroutes);
app.use("/api/activities", activityroute)
app.use("/api/donations", donationrouter);
app.use("/api/projects", projectroute)
app.use("/api/user", userroute)
app.use("/api/volunteer", volunteerroute)
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")))
app.use("my-application", volunteerroute)
app.use("/api/admin", adminroute)


export default app;
