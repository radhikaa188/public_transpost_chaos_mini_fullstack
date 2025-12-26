import mongoose from "mongoose";
import dotenv from "dotenv";
import Route from "../models/Route.model.js";
import routesData from "../data.js";
dotenv.config();

//only needed when hardcoding the data
const seedDB = async () => {
    try {
        //connect to the database
        await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/transport_app");
        console.log("Connected to MongoDB for seeding");

        //delete existing routes
        await Route.deleteMany({});
        console.log("Cleared existing routes");

        //insert new routes
        await Route.insertMany(routesData);
        console.log("Seeded routes successfully");

        //exit the process
        process.exit();
    } catch (error) {
        console.error("Error seeding DB:", error);
        process.exit(1);
    }
};

seedDB();
