const mongoose = require('mongoose');

// Định nghĩa Bộ khung dữ liệu
const habitSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: [true, 'Bạn phải nhập tên thói quen'] 
    },
    streak: { 
        type: Number, 
        default: 0 
    },
    lastCompleted: { 
        type: Date, 
        default: null 
    }
}, { 
    timestamps: true // Tự động thêm ngày tạo và ngày cập nhật
});

// Xuất Model để Controller có thể sử dụng
module.exports = mongoose.model('Habit', habitSchema);