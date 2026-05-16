const Habit = require('../models/habit.model');

// 1. Lấy danh sách thói quen để hiển thị lên màn hình (READ)
exports.getHabits = async (req, res) => {
    try {
        // Sắp xếp thói quen mới nhất lên đầu
        const habits = await Habit.find().sort({ createdAt: -1 });
        res.render('index', { habits }); 
    } catch (error) {
        res.status(500).send("Lỗi lấy dữ liệu: " + error.message);
    }
};

// 2. Xử lý khi thêm thói quen mới (CREATE)
exports.createHabit = async (req, res) => {
    try {
        const { name } = req.body;
        // Dữ liệu đã qua Middleware validate nên yên tâm tạo mới
        await Habit.create({ 
            name: name,
            streak: 0,
            lastCompleted: null
        });
        res.redirect('/'); 
    } catch (error) {
        res.status(500).send("Lỗi thêm thói quen: " + error.message);
    }
};

// 3. Xử lý khi bấm "Hoàn thành" 
exports.checkHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);
        if (!habit) return res.status(404).send("Không tìm thấy thói quen");

        const now = new Date();
        // Đưa về mốc 00:00:00 của ngày hôm nay để so sánh ngày
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Lấy ngày cuối cùng hoàn thành (nếu có)
        let lastDate = null;
        if (habit.lastCompleted) {
            lastDate = new Date(
                habit.lastCompleted.getFullYear(),
                habit.lastCompleted.getMonth(),
                habit.lastCompleted.getDate()
            );
        }

        // --- BẮT ĐẦU LOGIC TÍNH STREAK ---

        // TH 1: Hôm nay đã tích rồi -> Không tăng thêm (Tránh spam nút)
        if (lastDate && lastDate.getTime() === today.getTime()) {
            return res.redirect('/');
        }

        // Tính ngày hôm qua
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        // TH 2: Tích liên tiếp (Hôm qua mới tích, nay tích tiếp)
        if (lastDate && lastDate.getTime() === yesterday.getTime()) {
            habit.streak += 1;
        } 
        // TH 3: Mới bắt đầu hoặc đã bỏ lỡ (đứt chuỗi)
        else {
            habit.streak = 1;
        }

        habit.lastCompleted = now;
        await habit.save();
        res.redirect('/');

    } catch (error) {
        res.status(500).send("Lỗi cập nhật: " + error.message);
    }
};

// 4. Xóa thói quen theo ID (DELETE)
exports.deleteHabit = async (req, res) => {
    try {
        await Habit.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (error) {
        res.status(500).send("Lỗi khi xóa: " + error.message);
    }
};