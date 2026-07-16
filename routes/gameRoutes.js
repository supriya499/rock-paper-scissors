const express = require("express");
const router = express.Router();

const {
  playGame,
  getHistory,
  getScore,
  deleteHistory,
} = require("../controllers/gameController");

router.post("/play", playGame);
router.get("/history", getHistory);
router.get("/score", getScore);
router.delete("/history", deleteHistory);

module.exports = router;