//business logic(what happens when api hit)
import Route from "../models/Route.model.js";

// GET /routes
export const getRoutes = async (req, res) => {
  try {
    const routes = await Route.find({}, "routeId routeName");
    res.json(routes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /stops/:routeId
export const getStops = async (req, res) => {
  try {
    const { routeId } = req.params;
    const route = await Route.findOne({ routeId: parseInt(routeId) });

    if (!route) {
      return res.status(404).json({ message: "Route not found" });
    }

    res.json(route.stops);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /crowd/:stopId
export const getCrowdInfo = async (req, res) => {
  try {
    const { stopId } = req.params;

    // Find the route that contains this stop
    const route = await Route.findOne({ "stops.stopId": parseInt(stopId) });

    if (!route) {
      return res.status(404).json({ message: "Stop not found" });
    }

    const foundStop = route.stops.find(s => s.stopId === parseInt(stopId));

    // SIMULATE REAL-TIME DATA:
    // Randomize crowd level
    const crowdLevels = ["Low", "Medium", "High", "Very High"];
    const randomCrowd = crowdLevels[Math.floor(Math.random() * crowdLevels.length)];

    // Randomize time (+/- 5 mins variance)
    const baseTime = parseInt(foundStop.time); // Assuming stored as "5 min" -> parseInt gives 5
    const variance = Math.floor(Math.random() * 10) - 5; // -5 to +5
    const computedTime = Math.max(1, baseTime + variance); // Ensure at least 1 min

    // Return randomized time and crowd info
    res.json({
      stopId: foundStop.stopId,
      name: foundStop.name,
      time: `${computedTime} min`,
      crowd: randomCrowd
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
