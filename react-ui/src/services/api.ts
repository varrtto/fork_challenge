import { BasketballTeam, WeatherData } from "@shared/types";

const API_BASE_URL = "/api";

class ApiService {
  private async request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}`,
      );
    }

    return response.json();
  }

  async getBasketballTeams(): Promise<BasketballTeam[]> {
    return this.request<BasketballTeam[]>("/basketball-teams");
  }

  async getWeatherByCity(city: string): Promise<WeatherData> {
    return this.request<WeatherData>(
      `/weather?city=${encodeURIComponent(city)}`,
    );
  }
}

export const apiService = new ApiService();
