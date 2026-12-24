const FEEDBACK = require("../models/feedback.model");

const feedbackController = async (req, res) => {
  try {
    const { deviceId, feedback, suggestions, contact } = req.body;

    // Validation
    if (!deviceId || !feedback?.trim()) {
      return res.status(400).json({
        status: false,
        msg: "Device ID and Feedback are required",
      });
    }

    // Save feedback
    const feedbackData = await FEEDBACK.create({
      deviceId,
      feedback: feedback.trim(),
      suggestions: suggestions?.trim() || "",
      contact: contact?.trim() || "",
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

module.exports = feedbackController;
