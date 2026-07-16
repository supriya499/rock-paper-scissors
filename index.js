const express  = require('express');
const cors = require("cors");

const gameRoutes = require("./routes/gameRoutes");
const app=express()
//const PORT=5173
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API is working!");
});

app.use("/", gameRoutes);

const PORT = process.env.PORT || 5000;



app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
})