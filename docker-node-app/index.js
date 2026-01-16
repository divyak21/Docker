const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Docker API running 🚀",
    status: "success"
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
