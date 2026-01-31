const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @route   POST /api/auth/login
// @desc    Auth user & get token
// @access  Public
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });

        if (user && (await user.matchPassword(password))) {
            res.json({
                _id: user._id,
                username: user.username,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Invalid username or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @route   POST /api/auth/register
// @desc    Register a new admin (Development usage only mainly)
// @access  Public (or protected if you want to restrict)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;

    try {
        const userExists = await User.findOne({ username });

        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            username,
            password
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                username: user.username,
                token: generateToken(user._id)
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

router.get('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            username: user.username,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @route   PUT /api/auth/update-credentials
// @desc    Update admin username and password
// @access  Private
router.put('/update-credentials', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        const { currentPassword, newUsername, newPassword } = req.body;

        // Verify current password
        if (currentPassword && (await user.matchPassword(currentPassword))) {
            // Update username if provided
            if (newUsername) {
                user.username = newUsername;
            }
            // Update password if provided
            if (newPassword) {
                user.password = newPassword;
            }

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                username: updatedUser.username,
                token: generateToken(updatedUser._id), // Optional: Refresh token if needed, or user can stay logged in
            });
        } else {
            res.status(401).json({ message: 'Invalid current password' });
        }
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

module.exports = router;
