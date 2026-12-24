
const jwt = require("jsonwebtoken");
const USER = require("../models/user.model");

const jwtSecret = process.env.JWTSECRET;

const authentication = async (req, res, next) => {
  try {
    if (!jwtSecret) {
      throw new Error("JWTSECRET is not configured");
    }

    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        msg: "Authentication token required",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify JWT
    const decoded = jwt.verify(token, jwtSecret);

    // Find user in database
    const user = await USER.findById(decoded.userId).select(
      "_id deviceID fcmToken platform os ram rom osVersion appVersion loginCount"
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        msg: "User not found",
      });
    }

    // Attach user data to request
    req.user = user;

    next();

  } catch (error) {
    console.error("Authentication Error:", error);

    return res.status(401).json({
      success: false,
      msg: "Invalid or expired token",
    });
  }
};

module.exports = authentication;
