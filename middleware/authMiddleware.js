const jwt = require("jsonwebtoken");

//Checks for a Bearer token in the Authorization header
function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("No token provided");
    }

    const token = authHeader.split(" ")[1];

    //Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //Extract Id info from token
    req.user = { userId: decoded.userId };

    next();
  } catch (err) {
    res.status(401).json({ error: "Unauthorized: " + err.message });
  }
}

module.exports = authMiddleware;