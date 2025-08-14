const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    invoiceId: { type: String, required: true, unique: true },
    subscriptionPlan: { type: String, enum: ['Daily', 'Monthly'], required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Invoice', invoiceSchema);
