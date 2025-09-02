import { WeatherData } from "../../shared/types";
import { config } from "../config/env";

export async function getWeatherByCity(city: string): Promise<WeatherData> {
  const weatherApiKey = config.WEATHER_API_KEY;

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${weatherApiKey}&q=${city}&aqi=no`,
    );

    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }

    const weatherData = await response.json();
    return weatherData;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    throw new Error(`Failed to fetch weather data for ${city}`);
  }
}
