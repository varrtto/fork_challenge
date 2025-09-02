import { Box, CircularProgress, useMediaQuery, useTheme } from "@mui/material";
import { useWeather } from "../../hooks/useWeather";

export const WeatherInfo = () => {
  const { weather, loading, error } = useWeather();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  if (!weather) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%",
          flexDirection: "column",
        }}
      >
        <p>Choose a team, to get the weather info.</p>
        <p>{isMobile ? "👇" : "👈"} </p>
      </Box>
    );
  }
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      {loading && <CircularProgress />}
      {error && <div>Error: Unable to fetch weather data</div>}
      {!loading && !error && (
        <>
          <h1>{weather.location.name}</h1>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}
          >
            <div>
              <img src={weather.current.condition.icon} alt="weather icon" />
            </div>
            <div>
              <p>{weather.current.condition.text}</p>
              <p>{weather.current.temp_f}°F</p>
            </div>
          </Box>
        </>
      )}
    </Box>
  );
};
