const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  autoId: Number,
});

module.exports = mongoose.model("FormData", formSchema);
