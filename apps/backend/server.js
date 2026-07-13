require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(cors({ origin: ["http://localhost:3001", "http://127.0.0.1:5500"] }));
app.use(express.json());

app.use("/api/users", require("./routes/users"));
app.use("/api/products", require("./routes/products"));
app.use("/api/capsules", require("./routes/capsules"));
app.use("/api/orders", require("./routes/orders"));

app.get("/", (req, res) => {
  res.json({ message: "FlexiWardrobe API is running" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
