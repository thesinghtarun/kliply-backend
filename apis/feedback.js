const { FEEDBACK } = require("../model/feedbackModel");


const feedBack = async (req, res) => {
    try {
        const { deviceId, feedback } = req.body;

        if (!deviceId || !feedback) {
            res.status(404).json({ msg: 'Device Id & Feedback are required' });
        }

        const newFeedback = await FEEDBACK.create({
            deviceId,
            feedback
        });

        console.log('Feedback saved successfully');

        return res.status(201).json({
            success: true,
            msg: 'Feedback saved successfully',
            data: newFeedback
        });

    } catch (error) {
        console.error('Feedback error:', error);

        return res.status(500).json({
            success: false,
            msg: 'Failed to save feedback'
        });
    }
};

module.exports = feedBack;
