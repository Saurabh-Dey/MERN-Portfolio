
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const debugLogin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        const user = await User.findOne({ username: 'admin' });
        if (!user) {
            console.log('User admin NOT FOUND');
            process.exit();
        }
        console.log('User admin FOUND');
        console.log('Stored hashed password:', user.password);

        const isMatch = await user.matchPassword('password123');
        console.log('Password match result for "password123":', isMatch);
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

debugLogin();
