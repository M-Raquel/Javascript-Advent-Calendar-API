//Create the Express app and connect your routes
const express = require("express");
const app = express();
const mongoose = require("mongoose");

//Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Could not connect to MongoDB", err));

//Allows JSON request bodies
app.use(express.json());

//Routes
const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

//Exports the app for use in server.js
module.exports = app;