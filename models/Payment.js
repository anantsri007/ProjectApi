const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    productName: { type: String, required: true },
    date: { type: Date, default: Date.now },
    mode: { type: String, enum: ['Cash', 'Card', 'Online'], required: true },
    status: { type: String, enum: ['Pending', 'Paid', 'Failed'], default: 'Pending' }
});

module.exports = mongoose.model('Payment', paymentSchema);
