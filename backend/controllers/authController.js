const User = require('../models/User');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Mock successful registration
        const token = jwt.sign({ id: 'mock_id' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        res.status(201).json({ token, user: { id: 'mock_id', username, email } });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Mock successful login for any credentials
        const token = jwt.sign({ id: 'mock_id' }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        res.status(200).json({ token, user: { id: 'mock_id', username: 'demo_user', email } });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { register, login };
