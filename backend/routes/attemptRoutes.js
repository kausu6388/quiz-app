const express = require("express");
const router = express.Router();
const {
  submitAttempt,
  getUserHistory,
  getLeaderboard,
  getGlobalLeaderboard
} = require("../controllers/attemptController");
const { protect } = require("../middleware/authMiddleware");

router.get("/leaderboard/global", protect, getGlobalLeaderboard);
router.post("/:quizId", protect, submitAttempt);
router.get("/history/my-attempts", protect, getUserHistory);
router.get("/:quizId/leaderboard", protect, getLeaderboard);

module.exports = router;
