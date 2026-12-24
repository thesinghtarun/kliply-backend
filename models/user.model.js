const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true, unique: true },
    fcmToken: { type: String, required: true },
    platform: { type: String, required: true },
    osVersion: { type: String, required: true },
    ram: { type: String, required: true },
    rom: { type: String, required: true },
    appVersion:{type:String,required:true},
    loginCount: { type: Number, default: 1 },
  },
  { timestamps: true },
);

const USER = mongoose.model("USER", userSchema);

module.exports = USER;
