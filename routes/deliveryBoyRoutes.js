const express = require('express');
const router = express.Router();
const DeliveryBoy = require('../models/DeliveryBoy');

// Create Delivery Boy
router.post('/', async (req, res) => {
    try {
        const deliveryBoy = new DeliveryBoy(req.body);
        const saved = await deliveryBoy.save();
        res.json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Delivery Boys
router.get('/', async (req, res) => {
    const deliveryBoys = await DeliveryBoy.find();
    res.json(deliveryBoys);
});

// Get by ID
router.get('/:id', async (req, res) => {
    const deliveryBoy = await DeliveryBoy.findById(req.params.id);
    res.json(deliveryBoy);
});

// Update Delivery Boy
router.put('/:id', async (req, res) => {
    const updated = await DeliveryBoy.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// Delete Delivery Boy
router.delete('/:id', async (req, res) => {
    await DeliveryBoy.findByIdAndDelete(req.params.id);
    res.json({ message: 'Delivery boy deleted' });
});

module.exports = router;
