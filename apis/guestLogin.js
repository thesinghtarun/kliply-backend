const USER = require("../model/userModel");
// const jwt = require("jsonwebtoken");

const guestLogin = async (req, res) => {
  try {
    const {
      deviceID,
      fcmToken,
      platform,
      os,
      ram,
      rom,
      osVersion,
      appVersion,
    } = req.body;

    if (
      (!deviceID,
      !fcmToken,
      !platform,
      !os,
      !ram,
      !rom,
      !osVersion,
      !appVersion)
    ) {
      res.status(404).json({ msg: "Everything is required" });
    }

    const userData = await USER.create({
      deviceID: deviceID,
      fcmToken: fcmToken,
      platform: platform,
      os: os,
      ram: ram,
      rom: rom,
      osVersion: osVersion,
      appVersion: appVersion,
    });

    console.log("Guest-Login done");

    res.status(200).json({
      success: true,
      msg: "Guest-Login done",
      data: userData,
    });
  } catch (e) {
    res.status(500).json({ msg: `Server error: ${e}` });
  }
};

module.exports = guestLogin;
