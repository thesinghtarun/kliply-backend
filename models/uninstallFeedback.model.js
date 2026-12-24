const mongoose = require("mongoose");

const uninstallFeedbackSchema = new mongoose.Schema(
  {
    deviceId: { type: String, required: true },
    uninstallFeedback: { type: String, required: true },
  },
  { timestamps: true },
);

const UNINSTALLFEEDBACK = mongoose.model(
  "UNINSTALLFEEDBACK",
  uninstallFeedbackSchema,
);

module.exports = UNINSTALLFEEDBACK;
