const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let locations = [];

app.post("/location", (req, res) => {
  const { latitude, longitude } = req.body;

  locations.push({
    latitude,
    longitude,
    time: new Date()
  });

  console.log("📍 Location received:", latitude, longitude);
  res.json({ success: true });
});

app.get("/locations", (req, res) => {
  res.json(locations);
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
