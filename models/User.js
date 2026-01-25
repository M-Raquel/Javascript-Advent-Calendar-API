const mongoose = require("mongoose");

//Define what a User looks like in the database. The "Schema" is like a blueprint.
const userSchema = new mongoose.Schema({
    //Require a unique username and a password
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

//Export the model so it can be used in other files
module.exports = mongoose.model("User", userSchema);