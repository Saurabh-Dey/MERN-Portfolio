const express = require('express');
const router = express.Router();
const Education = require('../models/Education');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/education
// @desc    Get all education details
// @access  Public
router.get('/', async (req, res) => {
    try {
        const education = await Education.find().sort({ createdAt: -1 });
        res.json(education);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/education
// @desc    Add education
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const education = new Education(req.body);
        const createdEducation = await education.save();
        res.status(201).json(createdEducation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/education/:id
// @desc    Update education
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const education = await Education.findById(req.params.id);

        if (education) {
            Object.assign(education, req.body);
            const updatedEducation = await education.save();
            res.json(updatedEducation);
        } else {
            res.status(404).json({ message: 'Education not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/education/:id
// @desc    Delete education
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const education = await Education.findById(req.params.id);

        if (education) {
            await education.deleteOne();
            res.json({ message: 'Education removed' });
        } else {
            res.status(404).json({ message: 'Education not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
