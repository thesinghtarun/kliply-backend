const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    'deviceId': { type: String, required: true },
    'fcmToken': { type: String, required: true },
    'platform': { type: String, required: true },
    'os': { type: String, required: true },
    'ram': { type: String, required: true },
    'rom': { type: String, required: true },
    'osVersion': { type: String, required: true },
    'appVersion': { type: String, required: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;