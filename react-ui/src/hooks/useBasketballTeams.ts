import { apiService } from "../services/api";
import { setError, setLoading, setTeams } from "../store/basketballTeamsSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export const useBasketballTeams = () => {
  const dispatch = useAppDispatch();
  const { teams, loading, error } = useAppSelector(
    (state) => state.basketballTeams,
  );

  const fetchTeams = async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const data = await apiService.getBasketballTeams();
      dispatch(setTeams(data));
    } catch (err) {
      dispatch(
        setError(err instanceof Error ? err.message : "Failed to fetch teams"),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return {
    teams,
    loading,
    error,
    fetchTeams,
  };
};
