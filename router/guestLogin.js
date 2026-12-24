
const express = require("express");
const router = express.Router();

const guestLoginController = require('../controller/guestLoginController');

// Guest login route
router.post("/guest-login", guestLoginController);

module.exports = router;
