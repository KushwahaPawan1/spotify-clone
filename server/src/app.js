const express = require("express");
const cookieParser = require("cookie-parser");



const authRoutes = require("./routes/auth.routes");
const musicRoutes = require("./routes/music.routes");

const app = express();




// app.js, routes se pehle
const cors = require("cors");

app.set("trust proxy", 1);
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5174",
    credentials: true,
}));


app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);

module.exports = app;
