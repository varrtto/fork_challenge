import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

if (!process.env.BALLDONTLIE_API_KEY) {
  throw new Error("BALLDONTLIE_API_KEY environment variable is required");
}
if (!process.env.WEATHER_API_KEY) {
  throw new Error("WEATHER_API_KEY environment variable is required");
}

export const config = {
  BALLDONTLIE_API_KEY: process.env.BALLDONTLIE_API_KEY,
  WEATHER_API_KEY: process.env.WEATHER_API_KEY,
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
};
