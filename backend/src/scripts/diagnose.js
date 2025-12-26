import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.model.js";
import Route from "../models/Route.model.js";

dotenv.config({ path: "../../.env" }); // Adjust path to .env in backend root

const diagnose = async () => {
    console.log("--- START DIAGNOSTIC ---");
    try {
        const uri = process.env.MONGO_URI || "mongodb://localhost:27017/transport_app";
        console.log(`Attempting connection to: ${uri}`);
        await mongoose.connect(uri);
        console.log("MongoDB Connected Successfully ✅");

        const userCount = await User.countDocuments();
        console.log(`User Count: ${userCount}`);

        const routeCount = await Route.countDocuments();
        console.log(`Route Count: ${routeCount}`);

        if (routeCount === 0) {
            console.warn("WARNING: No routes found. Please run npm run seed.");
        }

        const routes = await Route.find();
        console.log("Routes Found:", JSON.stringify(routes, null, 2));

    } catch (error) {
        console.error("Diagnostic Failed ❌:", error);
    } finally {
        await mongoose.disconnect();
        console.log("--- END DIAGNOSTIC ---");
    }
};

diagnose();
