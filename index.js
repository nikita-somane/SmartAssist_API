require("dotenv").config();
require("./server");
const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();

// CORS
app.use(cors());

// Body parser (modern)
//app.use(express.json());
//app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Routes
app.use("/", routes);

// Error handler
app.use((err, req, res, next) => {
  console.error("ERROR:", err.message);
  res.status(err.status || 500).json({
    error: err.message
  });
});

const PORT = 8092;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;