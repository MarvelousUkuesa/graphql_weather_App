import { AppSyncResolverEvent } from "aws-lambda";
import axios from "axios";

// Store your OpenWeatherMap API key in an environment variable
const API_KEY = process.env.OPENWEATHERMAP_API_KEY;
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// Define argument types for each query
interface WeatherByCityArgs {
  city: string;
}

interface WeatherByCoordsArgs {
  lat: number;
  lon: number;
}

export const handler = async (
  event: AppSyncResolverEvent<WeatherByCityArgs | WeatherByCoordsArgs>
) => {
  if (!API_KEY) {
    throw new Error("OpenWeatherMap API key is not configured.");
  }

  const { arguments: args, info } = event;
  let params;

  // Determine which query is being called and set the params accordingly
  if (info.fieldName === "getWeather") {
    const cityArgs = args as WeatherByCityArgs;
    params = { q: cityArgs.city, appid: API_KEY, units: "metric" };
  } else if (info.fieldName === "getWeatherByCoords") {
    const coordsArgs = args as WeatherByCoordsArgs;
    params = {
      lat: coordsArgs.lat,
      lon: coordsArgs.lon,
      appid: API_KEY,
      units: "metric",
    };
  } else {
    throw new Error("Unknown field, unable to resolve.");
  }

  try {
    const response = await axios.get(API_URL, { params });
    const weatherData = response.data;

    return {
      temperature: weatherData.main.temp,
      description: weatherData.weather[0].description,
      humidity: weatherData.main.humidity,
      windSpeed: weatherData.wind.speed,
      icon: weatherData.weather[0].icon,
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    // You can customize the error response
    throw new Error("Could not fetch weather data.");
  }
};
