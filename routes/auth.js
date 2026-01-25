// Create the Auth route
const express = require("express");

//Create the router
const router = express.Router();
const { register, login } = require("../controllers/authController");

//Protected Route Middleware
const authMiddleware = require("../middleware/authMiddleware");

router.get("/protected", authMiddleware, (req, res) => {
  res.json({ message: "You accessed a protected route!", user: req.user });
});

//Connects POST /auth/register to the controller
router.post("/register", register);

// Connects POST /auth/login to the controller
router.post("/login", login);

module.exports = router;