const express = require("express");
const router = express.Router();

const feedbackController = require("../controller/feedbackController");
const uninstallFeedbackController = require("../controller/uninstallFeedbackController");

// Feedback route
router.post("/feedback", feedbackController);

router.post("/uninstall-feedback", uninstallFeedbackController);

module.exports = router;
