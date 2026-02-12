const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: String,
    age: Number,
    contact: String,
    city: String
});

module.exports = mongoose.model("User", UserSchema);
