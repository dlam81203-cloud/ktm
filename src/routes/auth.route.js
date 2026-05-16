const express = require('express');
const router = express.Router(); 
const authController = require('../controllers/auth.controller'); 

// Middleware kiểm tra đăng nhập (Ông bảo vệ)
const isAuth = (req, res, next) => {
    if (req.session && req.session.user) {
        next(); // Đã đăng nhập -> Cho đi tiếp
    } else {
        res.redirect('/login'); // Chưa đăng nhập -> Bắt quay về trang login 
    }
};

// --- ROUTES ĐĂNG NHẬP ---
router.get('/login', authController.getLogin); 
router.post('/login', authController.postLogin); 

// --- ROUTES ĐĂNG KÝ (Mới thêm) ---
router.get('/register', authController.getRegister); 
router.post('/register', authController.postRegister); 

// --- ROUTE ĐĂNG XUẤT ---
router.get('/logout', authController.logout); 

// Xuất cả router và middleware ra để sử dụng ở app.js và các route khác
module.exports = { authRouter: router, isAuth };