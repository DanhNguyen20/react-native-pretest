const jwt = require("jsonwebtoken");
const User = require("../models/User");

function requireLogin(req, res, next) {
  if (req.session.user) return next();
  req.flash("error", "Vui lòng đăng nhập để tiếp tục.");
  return res.redirect("/login");
}
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.session.user || !roles.includes(req.session.user.role)) {
      req.flash("error", "Bạn không có quyền thực hiện chức năng này.");
      return res.redirect("/");
    }
    next();
  };
}
async function protectApi(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ success: false, message: "Thiếu token xác thực." });
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "factory-plan-jwt-secret");
    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) return res.status(401).json({ success: false, message: "Tài khoản không hợp lệ." });
    req.user = user;
    next();
  } catch (e) { return res.status(401).json({ success: false, message: "Token không hợp lệ hoặc đã hết hạn." }); }
}
function apiRoles(...roles) {
  return (req, res, next) => roles.includes(req.user.role)
    ? next() : res.status(403).json({ success: false, message: "Không đủ quyền truy cập." });
}
module.exports = { requireLogin, requireRole, protectApi, apiRoles };
