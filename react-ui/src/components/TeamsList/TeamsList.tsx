import {
  Box,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { BasketballTeam } from "@shared/types";
import { useBasketballTeams } from "../../hooks/useBasketballTeams";
import { useWeather } from "../../hooks/useWeather";

export const TeamsList = () => {
  const { teams, loading, error } = useBasketballTeams();
  const { fetchWeather } = useWeather();

  const handleTeamClick = (team: BasketballTeam) => {
    const city = team.city !== "" ? team.city : team.name.split(" ")[0];
    fetchWeather(city);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        flexDirection: "column",
        minHeight: "400px",
      }}
    >
      {loading && <CircularProgress />}
      {error && <div>Error: Unable to fetch teams</div>}
      {!loading && !error && (
        <List
          sx={{
            maxHeight: 400,
            overflowY: "auto",
          }}
        >
          {teams.map((team) => (
            <ListItem
              key={team.id}
              onClick={() => handleTeamClick(team)}
              sx={{ cursor: "pointer" }}
              divider
            >
              <ListItemText primary={team.full_name} />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};
