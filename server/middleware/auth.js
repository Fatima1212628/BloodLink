const jwt = require("jsonwebtoken");

// Put this before any route that only the admin may use
function requireAdmin(req, res, next) {
  const header = req.headers.authorization || ""; // "Bearer <token>"
  const token = header.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Login required" });

  try {
    req.admin = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = requireAdmin;
