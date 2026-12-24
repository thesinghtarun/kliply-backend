const UNINSTALLFEEDBACK = require("../models/uninstallFeedback.model");

const uninstallFeedbackController = async (req, res) => {
  try {
    const { deviceId, uninstallFeedback } = req.body;

    // Validation
    if (!deviceId || !uninstallFeedback?.trim()) {
      return res.status(400).json({
        status: false,
        msg: "Device ID and Feedback are required",
      });
    }


    // Save feedback
    const feedbackData = await UNINSTALLFEEDBACK.create({
      deviceId,
      uninstallFeedback: uninstallFeedback.trim(),
     
    });

    return res.status(201).json({
      status: true,
      msg: "Thanks for your feedback!",
      data: feedbackData,
    });
  } catch (error) {
    console.error("Feedback Error:", error);

    return res.status(500).json({
      status: false,
      msg: "Internal Server Error",
    });
  }
};

module.exports = uninstallFeedbackController;
