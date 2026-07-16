const getConnection = require("../db");

const choices = ["Rock", "Paper", "Scissors"];

// Winner Logic
function findWinner(player, computer) {
  if (player === computer) {
    return "Draw";
  }

  if (
    (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper")
  ) {
    return "Win";
  }

  return "Lose";
}

// POST /play
const playGame = async (req, res) => {
  let connection;

  try {
    connection = await getConnection();

    const player = req.body.choice;

    const computer =
      choices[Math.floor(Math.random() * choices.length)];

    const result = findWinner(player, computer);

    await connection.execute(
      `INSERT INTO GAME_HISTORY
      (PLAYER_CHOICE, COMPUTER_CHOICE, RESULT)
      VALUES (:1, :2, :3)`,
      [player, computer, result],
      { autoCommit: true }
    );

    res.json({
      player,
      computer,
      result,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

// GET /history
const getHistory = async (req, res) => {
  let connection;

  try {
    connection = await getConnection();

    const result = await connection.execute(
      `SELECT * FROM GAME_HISTORY
       ORDER BY PLAYED_AT DESC`
    );

    res.json(result.rows);

  } catch (err) {
    console.log(err);

  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

// GET /score
const getScore = async (req, res) => {
  let connection;

  try {
    connection = await getConnection();

    const result = await connection.execute(`
      SELECT
      SUM(CASE WHEN RESULT='Win' THEN 1 ELSE 0 END) WINS,
      SUM(CASE WHEN RESULT='Lose' THEN 1 ELSE 0 END) LOSSES,
      SUM(CASE WHEN RESULT='Draw' THEN 1 ELSE 0 END) DRAWS
      FROM GAME_HISTORY
    `);

    res.json(result.rows[0]);

  } catch (err) {
    console.log(err);

  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

// DELETE /history
const deleteHistory = async (req, res) => {
  let connection;

  try {
    connection = await getConnection();

    await connection.execute(
      `DELETE FROM GAME_HISTORY`,
      [],
      { autoCommit: true }
    );

    res.json({
      message: "History Deleted Successfully"
    });

  } catch (err) {
    console.log(err);

  } finally {
    if (connection) {
      await connection.close();
    }
  }
};

module.exports = {
  playGame,
  getHistory,
  getScore,
  deleteHistory
};