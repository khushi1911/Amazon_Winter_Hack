
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
const requestRoutes = require("./routes/requestRoutes");
const donationRoutes = require("./routes/donationRoutes");
const missionRoutes = require("./routes/missionRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api/requests", requestRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/missions", missionRoutes);
app.use("/api/users", userRoutes);
// Basic route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to KINDORA API!",
        version: "1.0.0"
    });
});

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        project: "KINDORA"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`KINDORA server running on port ${PORT}`);
});
