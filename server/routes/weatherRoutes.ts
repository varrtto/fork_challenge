import { Router } from "express";
import { getWeatherByCity } from "../services/weatherService";

const router = Router();

router.get("/weather", async (req, res) => {
  try {
    const { city } = req.query;

    if (!city || typeof city !== "string") {
      return res.status(400).json({
        error: "City parameter is required and must be a string",
      });
    }

    const weatherData = await getWeatherByCity(city);
    return res.json(weatherData);
  } catch (error) {
    console.error("Error in weather route:", error);
    return res.status(500).json({
      error: "Failed to fetch weather data",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

export default router;
