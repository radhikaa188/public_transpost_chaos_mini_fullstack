import mongoose from "mongoose";

const stopSchema = new mongoose.Schema({
  stopId: { type: Number, required: true },
  name: String,
  time: String,
  crowd: String
});

const routeSchema = new mongoose.Schema({
  routeId: { type: Number, required: true, unique: true },
  routeName: String,
  stops: [stopSchema]
});

export default mongoose.model("Route", routeSchema);
