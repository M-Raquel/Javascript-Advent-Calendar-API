//Register Controller
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/User");

//Register Function
async function register(req, res) {
    try {
        const { username, password } = req.body;

        //Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            throw new Error("Username already exists");
        }
        //Hash the password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        //Create new user
        const newUser = new User({
            username,
            password: hashedPassword,
        });

        await newUser.save();

        res.json({ message: "User registered successfully" });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

//Login Function

async function login(req, res) {
    try {
        const { username, password } = req.body;

        //Check if user exists
        const user = await User.findOne({ username });
        if (!user) {
            throw new Error("Invalid username or password");
        }

        //Compare passwords
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error("Invalid username or password");
        }

        //Create JWT Token
        const token = jwt.sign(
            {userID: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "1h"}
        );

        res.json({ message: "Login successful", token });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

module.exports = { register, login };