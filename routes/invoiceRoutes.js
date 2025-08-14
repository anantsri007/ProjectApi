const express = require('express');
const router = express.Router();
const Invoice = require('../models/Invoice');

// Create Invoice
router.post('/', async (req, res) => {
    try {
        const invoice = new Invoice(req.body);
        const savedInvoice = await invoice.save();
        res.json(savedInvoice);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get All Invoices
router.get('/', async (req, res) => {
    const invoices = await Invoice.find();
    res.json(invoices);
});

// Get Single Invoice
router.get('/:id', async (req, res) => {
    const invoice = await Invoice.findById(req.params.id);
    res.json(invoice);
});

// Update Invoice
router.put('/:id', async (req, res) => {
    const updated = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});

// Delete Invoice
router.delete('/:id', async (req, res) => {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Invoice deleted' });
});

module.exports = router;
