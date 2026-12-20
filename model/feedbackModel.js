const mongoose = require('mongoose');

const feedBackSchema = new mongoose.Schema({
    'deviceId': { type: String, required: true },
    'feedback': { type: String, required: true }
}, { timestamps: true });

const FEEDBACK = mongoose.model('FEEDBACK', feedBackSchema);

module.exports = { FEEDBACK };