const getConnection = require("./db");

async function testConnection() {
  try {
    const connection = await getConnection();
    console.log("🎉 Connection Successful!");
    await connection.close();
  } catch (err) {
    console.error("Failed:", err.message);
  }
}

testConnection();