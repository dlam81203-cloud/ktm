const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true } // Trong đồ án SV, Lâm có thể để pass thuần cho dễ quản lý
});

module.exports = mongoose.model('User', userSchema);