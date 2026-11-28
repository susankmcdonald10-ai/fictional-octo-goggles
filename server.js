
const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.get("/api", (req, res) => {
  res.json({
    message: "Welcome to my API!",
    version: "1.0.0"
  });
});

app.get("/status", (req, res) => {
  res.json({
    online: true,
    uptime: process.uptime()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
