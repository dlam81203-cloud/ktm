const express = require('express');
const router = express.Router();
const habitController = require('../controllers/habit.controller');

// 1. IMPORT MIDDLEWARE VALIDATE (Kiểm tra dữ liệu trống)
const { validateHabit } = require('../middlewares/habit.middleware');

// 2. IMPORT MIDDLEWARE AUTH (Bắt buộc phải đăng nhập)
const { isAuth } = require('./auth.route'); 

// 3. Lấy danh sách thói quen (Trang chủ) - Cần đăng nhập
router.get('/', isAuth, habitController.getHabits);

// 4. Thêm mới một thói quen - Cần đăng nhập & Kiểm tra dữ liệu
router.post('/add', isAuth, validateHabit, habitController.createHabit);

// 5. Tích chọn hoàn thành để tính streak - Cần đăng nhập
router.post('/check/:id', isAuth, habitController.checkHabit);

// 6. Xóa thói quen theo ID - Cần đăng nhập
router.post('/delete/:id', isAuth, habitController.deleteHabit);

module.exports = router;