const express = require('express');
const router = express.Router();
const WorkExperience = require('../models/WorkExperience');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/work-experience
// @desc    Get all work experiences
// @access  Public
router.get('/', async (req, res) => {
    try {
        const experiences = await WorkExperience.find().sort({ order: 1, createdAt: -1 });
        res.json(experiences);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/work-experience
// @desc    Add a work experience
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { company, position, duration, description, order } = req.body;
        const experience = new WorkExperience({
            company,
            position,
            duration,
            description,
            order
        });
        const createdExperience = await experience.save();
        res.status(201).json(createdExperience);
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// @route   PUT /api/work-experience/:id
// @desc    Update a work experience
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const { company, position, duration, description, order } = req.body;
        const experience = await WorkExperience.findById(req.params.id);

        if (experience) {
            experience.company = company || experience.company;
            experience.position = position || experience.position;
            experience.duration = duration || experience.duration;
            experience.description = description || experience.description;
            experience.order = order !== undefined ? order : experience.order;

            const updatedExperience = await experience.save();
            res.json(updatedExperience);
        } else {
            res.status(404).json({ message: 'Work Experience not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   DELETE /api/work-experience/:id
// @desc    Delete a work experience
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const experience = await WorkExperience.findById(req.params.id);

        if (experience) {
            await experience.deleteOne();
            res.json({ message: 'Work Experience removed' });
        } else {
            res.status(404).json({ message: 'Work Experience not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
