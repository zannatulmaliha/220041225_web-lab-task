const Trainer = require('../models/trainerModel');
const mongoose = require('mongoose');

// Create new trainer
const createTrainer = async (req, res) => {
    const { name, email, specialization, experienceYears, hourlyRate, available, certifications } = req.body;

    try {
        const trainer = await Trainer.create({ name, email, specialization, experienceYears, hourlyRate, available, certifications });
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get all trainers
const getTrainers = async (req, res) => {
    const { specialization, available } = req.query;
    const query = {};

    if (available) {
        query.available = available === 'true';
    }
    if (specialization) {
        query.specialization = { $in: [specialization] };
    }

    try {
        const trainers = await Trainer.find(query).sort({ createdAt: -1 });
        res.status(200).json(trainers);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Get single trainer
const getTrainer = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }

    try {
        const trainer = await Trainer.findById(id);
        if (!trainer) {
            return res.status(404).json({ error: 'No such trainer' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update trainer
const updateTrainer = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }

    try {
        const trainer = await Trainer.findOneAndUpdate({ _id: id }, { ...req.body }, { new: true, runValidators: true });
        if (!trainer) {
            return res.status(404).json({ error: 'No such trainer' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Delete trainer
const deleteTrainer = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'No such trainer' });
    }

    try {
        const trainer = await Trainer.findOneAndDelete({ _id: id });
        if (!trainer) {
            return res.status(404).json({ error: 'No such trainer' });
        }
        res.status(200).json(trainer);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

module.exports = {
    createTrainer,
    getTrainers,
    getTrainer,
    updateTrainer,
    deleteTrainer
};
