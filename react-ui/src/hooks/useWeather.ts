import { apiService } from "../services/api";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setWeather,
  setWeatherError,
  setWeatherLoading,
} from "../store/weatherSlice";

export const useWeather = () => {
  const dispatch = useAppDispatch();
  const { weather, loading, error } = useAppSelector((state) => state.weather);

  const fetchWeather = async (city: string) => {
    try {
      dispatch(setWeatherLoading(true));
      dispatch(setWeatherError(null));
      const data = await apiService.getWeatherByCity(city);
      dispatch(setWeather(data));
    } catch (err) {
      dispatch(
        setWeatherError(
          err instanceof Error ? err.message : "Failed to fetch weather",
        ),
      );
    } finally {
      dispatch(setWeatherLoading(false));
    }
  };

  return {
    weather,
    loading,
    error,
    fetchWeather,
  };
};
