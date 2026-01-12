const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { initializeDatabase } = require("./models/init");
const connectionsRoutes = require("./routes/connections");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();

// Routes
app.get("/", (req, res) => {
    res.json({ message: "Database Connection Manager API", version: "1.0.0" });
});

app.use("/api/connections", connectionsRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
