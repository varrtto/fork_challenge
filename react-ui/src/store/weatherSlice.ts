import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WeatherData } from "@shared/types";

interface WeatherState {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  weather: null,
  loading: false,
  error: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    setWeather: (state, action: PayloadAction<WeatherData>) => {
      state.weather = action.payload;
    },
    setWeatherLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setWeatherError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setWeather, setWeatherLoading, setWeatherError } =
  weatherSlice.actions;
export default weatherSlice.reducer;
