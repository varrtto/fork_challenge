import { BalldontlieAPI } from "@balldontlie/sdk";
import { BasketballTeam } from "../../shared/types";
import { config } from "../config/env";

const api = new BalldontlieAPI({
  apiKey: config.BALLDONTLIE_API_KEY,
});

export async function getTeams(): Promise<BasketballTeam[]> {
  try {
    const teams = await api.nba.getTeams();
    return teams.data;
  } catch (error) {
    console.error("Error fetching basketball teams:", error);
    throw new Error("Failed to fetch basketball teams");
  }
}
