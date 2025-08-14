const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');

// Create Payment
router.post('/', async (req, res) => {
    try {
        const payment = new Payment(req.body);
        const saved = await payment.save();
        res.json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Payments
router.get('/', async (req, res) => {
    const payments = await Payment.find();
    res.json(payments);
});

// Get Payment by ID
router.get('/:id', async (req, res) => {
    const payment = await Payment.findById(req.params.id);
    res.json(payment);
});

// Update Payment
router.put('/:id', async (req, res) => {
    const updated = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// Delete Payment
router.delete('/:id', async (req, res) => {
    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Payment deleted' });
});

module.exports = router;
