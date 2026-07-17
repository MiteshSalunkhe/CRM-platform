const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const env = require("./config/env");
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const leadRoutes = require("./routes/leadRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const emailRoutes = require("./routes/emailRoutes");
const { apiLimiter } = require("./middleware/securityMiddleware");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

// Allow frontend requests and convert JSON request bodies into JavaScript objects.
app.use(cors());
app.use(express.json());

// Limit repeated requests to all API routes.
app.use("/api", apiLimiter);

// Simple route used to check whether the backend is running.
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Mini CRM API is running",
  });
});

// Connect each URL group to its route file.
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/email", emailRoutes);

// These must be placed after all valid routes.
app.use(notFound);
app.use(errorHandler);

// Start the server only after MongoDB connects successfully.
connectDB().then(() => {
  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
});
