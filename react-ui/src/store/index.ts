import { configureStore } from "@reduxjs/toolkit";
import basketballTeamsReducer from "./basketballTeamsSlice";
import weatherReducer from "./weatherSlice";

export const store = configureStore({
  reducer: {
    basketballTeams: basketballTeamsReducer,
    weather: weatherReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
