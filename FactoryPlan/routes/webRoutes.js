const router = require("express").Router();
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Order = require("../models/ProductionOrder");
const WorkCenter = require("../models/WorkCenter");
const Operation = require("../models/Operation");
const Log = require("../models/ProductionLog");
const { requireLogin, requireRole } = require("../middleware/auth");

router.get("/login", (req, res) => { if (req.session.user) return res.redirect("/dashboard"); res.render("login", { title: "Đăng nhập" }); });
router.get("/register", (req, res) => { if (req.session.user) return res.redirect("/dashboard"); res.render("register", { title: "Đăng ký tài khoản" }); });
router.post("/register", async (req, res, next) => {
  try {
    const fullName = String(req.body.fullName || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const confirmPassword = String(req.body.confirmPassword || "");
    if (fullName.length < 2 || fullName.length > 80 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 6) {
      req.flash("error", "Vui lòng nhập họ tên, email hợp lệ và mật khẩu ít nhất 6 ký tự.");
      return res.redirect("/register");
    }
    if (password !== confirmPassword) {
      req.flash("error", "Mật khẩu nhập lại chưa khớp.");
      return res.redirect("/register");
    }
    if (await User.findOne({ email })) {
      req.flash("error", "Email này đã được đăng ký.");
      return res.redirect("/register");
    }
    const user = await User.create({ fullName, email, password: await bcrypt.hash(password, 12), role: "operator" });
    req.session.user = { id: user._id, fullName: user.fullName, email: user.email, role: user.role };
    req.flash("success", "Đăng ký thành công. Chào mừng bạn đến với Factory Plan!");
    res.redirect("/dashboard");
  } catch (e) { next(e); }
});
router.post("/login", async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email }).select("+password");
    if (!user || !user.isActive || !(await bcrypt.compare(req.body.password || "", user.password))) {
      req.flash("error", "Email hoặc mật khẩu không chính xác."); return res.redirect("/login");
    }
    req.session.user = { id: user._id, fullName: user.fullName, email: user.email, role: user.role };
    res.redirect("/");
  } catch (e) { next(e); }
});
router.post("/logout", (req, res) => req.session.destroy(() => res.redirect("/")));

router.get("/", (req, res) => { if (req.session.user) return res.redirect("/dashboard"); res.render("landing", { title: "Điều độ sản xuất thông minh" }); });

// Các trang giới thiệu độc lập trước đăng nhập
const publicPages = {
  "/solutions": {title:"Giải pháp điều hành",eyebrow:"GIẢI PHÁP",heading:"Điều hành sản xuất trên một luồng dữ liệu thống nhất",description:"Kết nối kế hoạch, con người, máy móc và kết quả thực hiện để nhà máy chủ động kiểm soát tiến độ.",items:["Kế hoạch và lệnh sản xuất","Theo dõi công đoạn theo thời gian","Kiểm soát năng lực tổ máy","Đánh giá hiệu suất và chất lượng"]},
  "/production-planning": {title:"Điều độ sản xuất",eyebrow:"PLAN & SCHEDULE",heading:"Từ đơn hàng đến lịch sản xuất khả thi",description:"Quản lý lệnh sản xuất, công đoạn, năng lực tổ máy, kế hoạch và sản lượng trên cùng một hệ thống.",items:["Tạo và phân công lệnh sản xuất","Lập lịch theo ngày và ca","Theo dõi tiến độ kế hoạch – thực tế","Cảnh báo lệnh trễ và công đoạn ùn tắc"]},
  "/processes": {title:"Quản lý công đoạn",eyebrow:"SHOPFLOOR EXECUTION",heading:"Theo dõi từng công đoạn đang diễn ra",description:"Biết công đoạn nào đang chờ, đang chạy, bị dừng hoặc đã hoàn thành; cập nhật kết quả thực tế từ xưởng.",items:["Danh sách công đoạn theo lệnh","Trạng thái và sản lượng hoàn thành","Lý do tạm dừng và lịch sử xử lý","Bàn giao giữa các ca"]},
  "/machines": {title:"Máy móc & tổ máy",eyebrow:"CAPACITY & ASSETS",heading:"Nắm rõ năng lực trước khi phân lịch",description:"Quản lý tổ máy, thiết bị, công suất theo ca và tình trạng sẵn sàng để lập kế hoạch phù hợp.",items:["Danh mục tổ máy và thiết bị","Năng lực theo ca","Trạng thái sẵn sàng / bận / bảo trì","Theo dõi lịch bảo trì"]},
  "/warehouse": {title:"Kho & vật tư",eyebrow:"MATERIAL CONTROL",heading:"Chủ động vật tư cho từng lệnh",description:"Theo dõi tồn kho nguyên vật liệu, nhu cầu cấp phát và luồng vật tư phục vụ sản xuất.",items:["Danh mục nguyên vật liệu","Theo dõi tồn kho","Phiếu nhập – xuất – cấp phát","Cảnh báo vật tư dưới định mức"]},
  "/quality": {title:"Quản lý chất lượng",eyebrow:"QUALITY CONTROL",heading:"Kiểm soát chất lượng ngay tại công đoạn",description:"Ghi nhận số lượng đạt, lỗi, nguyên nhân và lịch sử kiểm tra để giảm sai hỏng lặp lại.",items:["Ghi nhận sản phẩm đạt và lỗi","Phân loại nguyên nhân lỗi","Theo dõi chất lượng theo lệnh","Tổng hợp tỷ lệ lỗi"]},
  
  "/reports-info": {title:"Báo cáo sản xuất",eyebrow:"PRODUCTION INSIGHT",heading:"Biến dữ liệu xưởng thành quyết định",description:"Tổng hợp sản lượng, tiến độ, hiệu suất và tình trạng thực hiện theo lệnh, tổ máy và ca.",items:["Sản lượng đạt và sản phẩm lỗi","Tiến độ lệnh sản xuất","Hiệu suất tổ máy","Báo cáo theo ca và khoảng thời gian"]}
};
router.get(Object.keys(publicPages), (req,res)=>{if(req.session.user)return res.redirect('/dashboard');res.render('public-page',{...publicPages[req.path],pages:publicPages});});
router.get('/download', (req,res)=>res.render('download',{title:'Ứng dụng Android Factory Plan', apkAvailable:fs.existsSync(path.join(__dirname,"../public/downloads/FactoryPlan.apk"))}));


router.get("/dashboard", requireLogin, async (req, res, next) => {
  try {
    const [totalOrders, running, centers, logs, recentOrders] = await Promise.all([
      Order.countDocuments(), Order.countDocuments({ status: "in_progress" }),
      WorkCenter.countDocuments({ status: "available" }),
      Log.aggregate([{ $group: { _id: null, good: { $sum: "$goodQuantity" }, defect: { $sum: "$defectQuantity" } } }]),
      Order.find().sort({ createdAt: -1 }).limit(6)
    ]);
    res.render("dashboard", { title: "Tổng quan", stats: { totalOrders, running, centers, good: logs[0]?.good || 0, defect: logs[0]?.defect || 0 }, recentOrders });
  } catch (e) { next(e); }
});
router.get("/orders", requireLogin, async (req, res, next) => {
  try {
    const q = {};
    if (req.query.status) q.status = req.query.status;
    if (req.query.search) q.$or = [{ orderCode: new RegExp(req.query.search, "i") }, { productName: new RegExp(req.query.search, "i") }];
    const [orders, operators] = await Promise.all([Order.find(q).populate("assignedTo", "fullName").sort({ plannedStart: 1 }), User.find({ role: "operator", isActive: true }).select("fullName email")]);
    res.render("orders", { title: "Lệnh sản xuất", orders, operators });
  } catch (e) { next(e); }
});
router.get("/orders/new", requireLogin, requireRole("admin", "planner"), (req, res) => res.render("order-form", { title: "Tạo lệnh sản xuất", order: {} }));
router.post("/orders", requireLogin, requireRole("admin", "planner"), async (req, res, next) => {
  try {
    const b = req.body;
    if (!b.orderCode || !b.productName || !b.productCode || Number(b.quantity) < 1 || !b.plannedStart || !b.plannedEnd) {
      req.flash("error", "Vui lòng nhập đầy đủ thông tin hợp lệ."); return res.redirect("/orders/new");
    }
    if (new Date(b.plannedEnd) < new Date(b.plannedStart)) {
      req.flash("error", "Ngày kết thúc phải sau ngày bắt đầu."); return res.redirect("/orders/new");
    }
    await Order.create({ ...b, quantity: Number(b.quantity), createdBy: req.session.user.id });
    req.flash("success", "Đã tạo lệnh sản xuất."); res.redirect("/orders");
  } catch (e) { next(e); }
});
router.post("/orders/:id/assign", requireLogin, requireRole("admin", "planner", "supervisor"), async (req,res,next)=>{
  try { const worker=await User.findOne({_id:req.body.userId,role:"operator",isActive:true}); if(!worker){req.flash("error","Vui lòng chọn tài khoản công nhân hợp lệ.");return res.redirect("/orders");} const order=await Order.findByIdAndUpdate(req.params.id,{assignedTo:worker._id}); if(!order){req.flash("error","Không tìm thấy lệnh sản xuất.");return res.redirect("/orders");} req.flash("success",`Đã phân công ${order.orderCode} cho ${worker.fullName}.`);res.redirect("/orders"); } catch(e){next(e)}
});
router.post("/orders/:id/status", requireLogin, requireRole("admin", "planner", "supervisor"), async (req, res, next) => {
  try {
    const allowed = ["draft", "planned", "in_progress", "paused", "completed", "cancelled"];
    if (!allowed.includes(req.body.status)) { req.flash("error", "Trạng thái không hợp lệ."); return res.redirect("/orders"); }
    await Order.findByIdAndUpdate(req.params.id, { status: req.body.status });
    req.flash("success", "Đã cập nhật trạng thái."); res.redirect("/orders");
  } catch (e) { next(e); }
});
router.get("/work-centers", requireLogin, async (req, res, next) => {
  try { res.render("work-centers", { title: "Tổ máy & năng lực", centers: await WorkCenter.find().sort({ centerCode: 1 }) }); }
  catch (e) { next(e); }
});
router.get("/operations", requireLogin, async (req, res, next) => {
  try {
    const operations = await Operation.find().populate("order", "orderCode productName").populate("workCenter", "name centerCode").sort({ plannedStart: 1 });
    res.render("operations", { title: "Điều độ công đoạn", operations });
  } catch (e) { next(e); }
});
router.get("/production", requireLogin, async (req, res, next) => {
  try {
    const logs = await Log.find().populate("order", "orderCode productName").populate("workCenter", "name").populate("reportedBy", "fullName").sort({ reportDate: -1 }).limit(100);
    res.render("production", { title: "Sản lượng", logs });
  } catch (e) { next(e); }
});
router.get("/reports", requireLogin, async (req, res, next) => {
  try {
    const summary = await Log.aggregate([{ $group: { _id: null, good: { $sum: "$goodQuantity" }, defect: { $sum: "$defectQuantity" } } }]);
    const status = await Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
    res.render("reports", { title: "Báo cáo", summary: summary[0] || { good: 0, defect: 0 }, status });
  } catch (e) { next(e); }
});
module.exports = router;
