const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "https://research-ethics-portal-frontend.onrender.com"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Upload folder
app.use("/upload", express.static(path.join(__dirname, "upload")));

// Import routes
const userRoutes = require("./routes/userRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const reviewerRoutes = require("./routes/reviewerRoutes");
const memberSecretaryRoutes = require("./routes/memberSecretaryRoutes");
const chairpersonRoutes = require("./routes/chairpersonRoutes");

// Test route
app.get("/hello", (req, res) => {
    res.send("HELLO WORKS");
});

// Home route
app.get("/", (req, res) => {
    res.send("Research Ethics Portal API is Running...");
});

// API routes
app.use("/api/users", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/reviewer", reviewerRoutes);
app.use("/api/member-secretary", memberSecretaryRoutes);
app.use("/api/chairperson", chairpersonRoutes);

// Chairperson test route
app.get("/api/chairperson/test", (req, res) => {
    console.log("✅ CHAIRPERSON TEST HIT");
    res.json({
        success: true,
        message: "Chairperson route works!"
    });
});

module.exports = app;