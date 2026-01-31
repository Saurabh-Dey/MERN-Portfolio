const express = require('express');
const router = express.Router();
const Technology = require('../models/Technology');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/technologies
// @desc    Get all technologies
// @access  Public
router.get('/', async (req, res) => {
    try {
        const technologies = await Technology.find().sort({ category: 1, proficiency: -1 });
        res.json(technologies);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/technologies
// @desc    Add technology
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const technology = new Technology(req.body);
        const createdTechnology = await technology.save();
        res.status(201).json(createdTechnology);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   PUT /api/technologies/:id
// @desc    Update technology
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const technology = await Technology.findById(req.params.id);

        if (technology) {
            Object.assign(technology, req.body);
            const updatedTechnology = await technology.save();
            res.json(updatedTechnology);
        } else {
            res.status(404).json({ message: 'Technology not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @route   DELETE /api/technologies/:id
// @desc    Delete technology
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const technology = await Technology.findById(req.params.id);

        if (technology) {
            await technology.deleteOne();
            res.json({ message: 'Technology removed' });
        } else {
            res.status(404).json({ message: 'Technology not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
