import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "TableTurn is running" });
});

app.get("/", (req, res) => {
  res.send("TableTurn API is live!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
