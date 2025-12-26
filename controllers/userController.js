const User = require('../models/userModel');
const mongoose = require('mongoose');

// Create new user
const createUser = async (req, res) => {
    const { name, email, age, membershipType, active } = req.body;

    try {
        const user = await User.create({ name, email, age, membershipType, active });
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all users
const getUsers = async (req, res) => {
    const { active, membershipType } = req.query;
    const query = {};

    if (active) {
        query.active = active === 'true';
    }
    if (membershipType) {
        query.membershipType = membershipType;
    }

    try {
        const users = await User.find(query).sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get single user
const getUser = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }

    try {
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ error: 'No such user' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update user
const updateUser = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }

    try {
        const user = await User.findOneAndUpdate({ _id: id }, { ...req.body }, { new: true, runValidators: true });
        if (!user) {
            return res.status(404).json({ error: 'No such user' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete user
const deleteUser = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such user' });
    }

    try {
        const user = await User.findOneAndDelete({ _id: id });
        if (!user) {
            return res.status(404).json({ error: 'No such user' });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createUser,
    getUsers,
    getUser,
    updateUser,
    deleteUser
};
