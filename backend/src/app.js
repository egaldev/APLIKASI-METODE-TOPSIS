const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const criteriaRoutes = require("./routes/criteriaRoutes");
const alternativeRoutes = require("./routes/alternativeRoutes");
const alternativeScoreRoutes = require("./routes/alternativeScoreRoutes");
const topsisRoutes = require("./routes/topsisRoutes");
const userRoutes =
    require("./routes/userRoutes");

const db = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/criteria", criteriaRoutes);
app.use("/api/alternatives", alternativeRoutes);
app.use("/api/alternative-scores", alternativeScoreRoutes);
app.use("/api/topsis", topsisRoutes);
app.use("/api/scores", alternativeScoreRoutes);
app.use(
    "/api/users",
    userRoutes
);

// health check
app.get("/api/health", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT NOW() as server_time");

        res.status(200).json({
            success: true,
            message: "API running successfully",
            database: "connected",
            time: rows[0].server_time,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            database: "disconnected",
            error: error.message,
        });
    }
});

module.exports = app;