const mongoose = require('mongoose');

const deliveryBoySchema = new mongoose.Schema({
    name: { type: String, required: true },
    contact: { type: String, required: true },
    assignedRoute: { type: String },
    availabilityStatus: { type: Boolean, default: true }
});

module.exports = mongoose.model('DeliveryBoy', deliveryBoySchema);
