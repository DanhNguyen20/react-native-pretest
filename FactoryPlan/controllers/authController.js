const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res, next) => {
  try {
    const fullName = String(req.body.fullName || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (fullName.length < 2 || fullName.length > 80 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6)
      return res.status(400).json({ success: false, message: "Vui lòng nhập đủ thông tin; mật khẩu tối thiểu 6 ký tự." });
    if (await User.findOne({ email })) return res.status(409).json({ success: false, message: "Email đã được sử dụng." });
    const user = await User.create({ fullName, email, password: await bcrypt.hash(password, 12), role: "operator" });
    res.status(201).json({ success: true, message: "Tạo tài khoản thành công.", data: { id: user._id, fullName, email, role: user.role } });
  } catch (e) { next(e); }
};
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !user.isActive || !(await bcrypt.compare(password || "", user.password)))
      return res.status(401).json({ success: false, message: "Email hoặc mật khẩu không đúng." });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || "factory-plan-jwt-secret", { expiresIn: "8h" });
    res.json({ success: true, message: "Đăng nhập thành công.", token, data: { id: user._id, fullName: user.fullName, email: user.email, role: user.role } });
  } catch (e) { next(e); }
};
exports.me = async (req, res) => res.json({ success: true, data: { id: req.user._id, fullName: req.user.fullName, email: req.user.email, role: req.user.role } });
