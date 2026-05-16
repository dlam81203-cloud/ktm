const User = require('../models/user.model');
const bcrypt = require('bcrypt');

// 1. Hiển thị trang đăng nhập
exports.getLogin = (req, res) => {
    res.render('login');
};

// 2. Xử lý đăng nhập
exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        
        // Dòng log để Lâm kiểm tra ở Terminal
        console.log("Dữ liệu User tìm thấy:", user);

        if (user) {
            const match = await bcrypt.compare(password, user.password);
            console.log("Kết quả so khớp mật khẩu:", match);

            if (match) {
                req.session.user = user; 
                return res.redirect('/');
            }
        } 
        
        res.send('<script>alert("Sai tài khoản hoặc mật khẩu!"); window.location.href="/login";</script>');
    } catch (err) {
        res.status(500).send("Lỗi đăng nhập: " + err.message);
    }
};

// 3. Hiển thị trang đăng ký (MỚI THÊM)
exports.getRegister = (req, res) => {
    res.render('register');
};

// 4. Xử lý đăng ký tài khoản mới (MỚI THÊM)
exports.postRegister = async (req, res) => {
    const { username, password } = req.body;
    try {
        // Mã hóa mật khẩu trước khi lưu theo yêu cầu số 10
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        const newUser = new User({
            username: username,
            password: hashedPassword
        });
        
        await newUser.save();
        res.send('<script>alert("Đăng ký thành công! Hãy đăng nhập nhé."); window.location.href="/login";</script>');
    } catch (err) {
        res.status(500).send("Lỗi đăng ký: " + err.message);
    }
};

// 5. Đăng xuất
exports.logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.redirect('/');
        }
        res.clearCookie('connect.sid'); 
        res.redirect('/login');
    });
};