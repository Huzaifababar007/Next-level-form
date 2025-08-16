const mongoose = require("mongoose");

const formDataSchema = new mongoose.Schema(
  {
    formId: {
      type: Number,
      unique: true,
    },
    firstName: String,
    lastName: String,
    age: String,
    email: String,
    phone: String,
    game: String,
    hobbies: String,
    day: String,
    slot: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("FormData", formDataSchema);
