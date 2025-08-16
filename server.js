const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const formRoutes = require("./models/routes/formRoutes");
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("✅ API is running successfully");
});
app.use("/api", formRoutes);
mongoose
  .connect(
    "mongodb+srv://huzaifababar007:HUZ123aifa@cluster0.ulq4oy6.mongodb.net/nextform?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("✅ MongoDB connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
  
