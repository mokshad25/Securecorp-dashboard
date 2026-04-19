const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const documentRoutes = require("./routes/documents");
const adminRoutes = require("./routes/admin");
const alertRoutes = require("./routes/alerts");

const app = express();

app.use(cors());
app.use(express.json());

// SERVE FRONTEND
app.use(express.static(path.join(__dirname, "../frontend")));

app.use("/auth", authRoutes);
app.use("/documents", documentRoutes);
app.use("/admin", adminRoutes);
app.use("/alerts", alertRoutes);

app.listen(5050, () => {
  console.log("Server running on port 5050");
});