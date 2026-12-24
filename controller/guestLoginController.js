
const USER = require('../models/user.model');
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const jwtSecret = process.env.JWTSECRET;

const guestLogin = async (req, res) => {
  try {
    if (!jwtSecret) {
      throw new Error("JWTSECRET is not configured");
    }

    const {
      deviceId,
      fcmToken,
      platform,
      ram,
      rom,
      osVersion,
      appVersion,
    } = req.body;

    // Validate required fields
    if (
      !deviceId ||
      !fcmToken ||
      !platform ||
      !ram ||
      !rom ||
      !osVersion ||
      !appVersion
    ) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }

    // Find existing user or create new user
    const userData = await USER.findOneAndUpdate(
      { deviceId },
      {
        $set: {
          fcmToken,
          platform,
          ram,
          rom,
          osVersion,
          appVersion,
        },
        $inc: {
          loginCount: 1,
        },
        $setOnInsert: {
          deviceId,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    // Generate JWT
    const token = jwt.sign(
      {
        userId: userData._id,
        deviceId: userData.deviceId,
      },
      jwtSecret,
      {
        jwtid: crypto.randomUUID(),
      }
    );

    return res.status(200).json({
      success: true,
      msg: "Guest login successful",
      token,
      data: {
        userId: userData._id,
        deviceId: userData.deviceId,
        fcmToken: userData.fcmToken,
        platform: userData.platform,
        ram: userData.ram,
        rom: userData.rom,
        osVersion: userData.osVersion,
        appVersion: userData.appVersion,
        loginCount: userData.loginCount,
      },
    });

  } catch (error) {
    console.error("Guest Login Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Internal server error",
    });
  }
};

module.exports = guestLogin;
