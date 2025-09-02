import { Button, Grid } from "@mui/material";
import "./App.css";
import { TeamsList } from "./components/TeamsList";
import { WeatherInfo } from "./components/WeatherInfo";
import { useBasketballTeams } from "./hooks/useBasketballTeams";
import rsLogo from "./logo-with-name.png";

const CONTACT_EMAIL = "paul@realsynch.com";
const README_URI =
  "https://github.com/ReWattInc/rs_challenge/blob/main/README.md";

export const App = () => {
  const { teams, fetchTeams } = useBasketballTeams();

  return (
    <div className="App">
      <header className="App-header">
        <img src={rsLogo} className="App-logo" alt="logo" />
      </header>
      <main>
        <Button
          variant="contained"
          target="_blank"
          href={README_URI}
          size="large"
          sx={{ m: 2, bgcolor: "#00003C" }}
          disableElevation
        >
          Instructions
        </Button>
        <Button
          variant="contained"
          target="_blank"
          href={`mailto:${CONTACT_EMAIL}?subject=RealSynch Developer Challenge`}
          size="large"
          sx={{ m: 2, bgcolor: "#00003C" }}
          disableElevation
        >
          Ask a Question
        </Button>
        <Button
          variant="contained"
          onClick={fetchTeams}
          size="large"
          sx={{ m: 2, bgcolor: "#00003C" }}
          disableElevation
        >
          Basketball teams
        </Button>
        {teams && teams.length !== 0 && (
          <Grid
            container
            spacing={2}
            sx={{
              width: "100%",
              marginTop: 2,
              justifyContent: "space-around",
              flexDirection: { xs: "column-reverse", md: "row" },
            }}
          >
            <Grid item xs={12} md={6}>
              <TeamsList />
            </Grid>
            <Grid item xs={12} md={6}>
              <WeatherInfo />
            </Grid>
          </Grid>
        )}
      </main>
    </div>
  );
};
