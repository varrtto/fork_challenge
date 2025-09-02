import { Router } from "express";
import { getTeams } from "../services/basketballService";

const router = Router();

router.get("/basketball-teams", async (req, res) => {
  try {
    const teams = await getTeams();
    return res.json(teams);
  } catch (error) {
    console.error("Error in basketball teams route:", error);
    return res.status(500).json({
      error: "Failed to fetch basketball teams",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

export default router;
