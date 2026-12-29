const { body, validationResult } = require("express-validator");
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, message: "Dữ liệu không hợp lệ.", errors: errors.array() });
  next();
};
const orderRules = [
  body("orderCode").trim().notEmpty().withMessage("Mã lệnh là bắt buộc."),
  body("productName").trim().notEmpty().withMessage("Tên sản phẩm là bắt buộc."),
  body("productCode").trim().notEmpty().withMessage("Mã sản phẩm là bắt buộc."),
  body("quantity").isInt({ min: 1 }).withMessage("Số lượng phải lớn hơn 0."),
  body("plannedStart").isISO8601().withMessage("Ngày bắt đầu không hợp lệ."),
  body("plannedEnd").isISO8601().withMessage("Ngày kết thúc không hợp lệ.")
];
module.exports = { validate, orderRules };
