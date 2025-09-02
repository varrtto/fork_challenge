import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { BasketballTeam } from "@shared/types";

interface BasketballTeamsState {
  teams: BasketballTeam[];
  loading: boolean;
  error: string | null;
}

const initialState: BasketballTeamsState = {
  teams: [],
  loading: false,
  error: null,
};

const basketballTeamsSlice = createSlice({
  name: "basketballTeams",
  initialState,
  reducers: {
    setTeams: (state, action: PayloadAction<BasketballTeam[]>) => {
      state.teams = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setTeams, setLoading, setError } = basketballTeamsSlice.actions;
export default basketballTeamsSlice.reducer;
