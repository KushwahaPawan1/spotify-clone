const express = require("express");
const cookieParser = require("cookie-parser");



const authRoutes = require("./routes/auth.routes");
const musicRoutes = require("./routes/music.routes");

const app = express();


// app.js, routes se pehle
const cors = require("cors");
app.use(cors({ origin: "http://localhost:5173", credentials: true }));


app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);

module.exports = app;
