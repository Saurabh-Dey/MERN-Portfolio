const express = require('express');
const router = express.Router();
const PersonalInfo = require('../models/PersonalInfo');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/info
// @desc    Get personal info
// @access  Public
router.get('/', async (req, res) => {
    try {
        // Assuming there's only one personal info document
        const info = await PersonalInfo.findOne();
        if (info) {
            res.json(info);
        } else {
            // Return empty object or specific status if not set yet
            res.json({});
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/info
// @desc    Create or Update personal info
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        let info = await PersonalInfo.findOne();

        if (info) {
            // Update
            Object.assign(info, req.body);
            const updatedInfo = await info.save();
            res.json(updatedInfo);
        } else {
            // Create
            info = new PersonalInfo(req.body);
            const createdInfo = await info.save();
            res.status(201).json(createdInfo);
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
