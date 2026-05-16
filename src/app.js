const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');
const session = require('express-session'); // Thêm session để làm đăng nhập

// 1. GỌI ROUTE VÀO ĐÂY
const habitRoutes = require('./routes/habit.route');
const { authRouter } = require('./routes/auth.route'); // Route cho đăng nhập/đăng xuất

dotenv.config();
const app = express();

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log(' Đã kết nối MongoDB thành công!'))
    .catch(err => console.error(' Lỗi kết nối DB:', err));

// --- Cấu hình Middleware ---
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Cấu hình thư mục Public (CSS, Hình ảnh) - Đáp ứng CLO5
app.use(express.static(path.join(__dirname, 'public')));

// Cấu hình Session (Quan trọng để làm chức năng Đăng nhập)
app.use(session({
    secret: 'bi-mat-lam-uda-it24c', // Chuỗi ký tự bảo mật tùy chọn
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 3600000 } 
}));

// Middleware để truyền thông tin User vào tất cả các file EJS
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

// Cấu hình View Engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// --- 2. SỬ DỤNG ROUTE Ở ĐÂY ---

// Route cho xác thực (Login/Logout)
app.use('/', authRouter);

// Route cho quản lý thói quen
app.use('/', habitRoutes);

// Khởi chạy Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(` Server đang chạy tại: http://localhost:${PORT}`);
});