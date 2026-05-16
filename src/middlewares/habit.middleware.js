const Joi = require('joi'); 

exports.validateHabit = (req, res, next) => {
    const { name } = req.body;

    // 1. Định nghĩa luật kiểm tra bằng Joi đúng theo yêu cầu đồ án 
    const schema = Joi.object({
        name: Joi.string()
            .trim()
            .min(3)
            .max(50)
            .required()
            .messages({
                'string.empty': 'Tên thói quen không được để trống đâu nhé!',
                'string.min': 'Tên thói quen phải có ít nhất 3 ký tự nhen Lâm!',
                'any.required': 'Bạn cần phải nhập tên thói quen!'
            })
    });

    // 2. Thực hiện kiểm tra dữ liệu 
    const { error } = schema.validate(req.body);

    // 3. Nếu có lỗi (dữ liệu trống hoặc quá ngắn), chặn lại và hiện thông báo alert
    if (error) {
        console.log("Cảnh báo Joi Validate: " + error.details[0].message);
        return res.status(400).send(`
            <script>
                alert("${error.details[0].message}");
                window.location.href = "/";
            </script>
        `);
    }

    // 4. Nếu dữ liệu ổn, gọi next() để cho phép đi tiếp vào Controller 
    next();
};