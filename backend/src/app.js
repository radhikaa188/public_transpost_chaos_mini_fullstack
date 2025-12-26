// app.js is for the express app setup
import express from "express";
import cors from "cors";
import routeRoutes from "./routes/route.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

//this is middleware & express.json reads the json data from frontend and converts it into the javascript object
app.use(express.json());
app.use(cors());

//route calling
app.use("/auth", authRoutes);
app.use("/", routeRoutes);

app.get("/", (req, res) => {
  //.send shows the data on the ui page
  res.send("Backend is running 🚀");
});

export default app;
