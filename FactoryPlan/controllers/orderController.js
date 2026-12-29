const Order = require("../models/ProductionOrder");
exports.list = async (req, res, next) => {
  try {
    const q = {};
    if (req.query.status) q.status = req.query.status;
    if (req.query.priority) q.priority = req.query.priority;
    if (req.query.search) q.$or = [
      { orderCode: new RegExp(req.query.search, "i") },
      { productName: new RegExp(req.query.search, "i") },
      { productCode: new RegExp(req.query.search, "i") }
    ];
    const page = Math.max(1, Number(req.query.page) || 1), limit = Math.min(100, Number(req.query.limit) || 20);
    const [items, total] = await Promise.all([
      Order.find(q).populate("createdBy", "fullName").sort({ plannedStart: 1 }).skip((page - 1) * limit).limit(limit),
      Order.countDocuments(q)
    ]);
    res.json({ success: true, data: items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try {
    const item = await Order.findById(req.params.id).populate("createdBy", "fullName");
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy lệnh sản xuất." });
    res.json({ success: true, data: item });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    if (new Date(req.body.plannedEnd) < new Date(req.body.plannedStart))
      return res.status(400).json({ success: false, message: "Ngày kết thúc phải sau ngày bắt đầu." });
    const item = await Order.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, message: "Đã tạo lệnh sản xuất.", data: item });
  } catch (e) { if (e.code === 11000) return res.status(409).json({ success: false, message: "Mã lệnh đã tồn tại." }); next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const item = await Order.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy lệnh sản xuất." });
    if (item.status === "completed" || item.status === "cancelled")
      return res.status(400).json({ success: false, message: "Không thể sửa lệnh đã hoàn tất hoặc hủy." });
    Object.assign(item, req.body); await item.save();
    res.json({ success: true, message: "Đã cập nhật lệnh sản xuất.", data: item });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const item = await Order.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy lệnh sản xuất." });
    res.json({ success: true, message: "Đã xóa lệnh sản xuất." });
  } catch (e) { next(e); }
};

exports.assign = async (req,res,next)=>{
  try { const User=require('../models/User'); const worker=await User.findOne({_id:req.body.userId,role:'operator',isActive:true}); if(!worker)return res.status(404).json({success:false,message:'Không tìm thấy tài khoản công nhân hợp lệ.'}); const item=await Order.findByIdAndUpdate(req.params.id,{assignedTo:worker._id},{new:true}).populate('assignedTo','fullName email'); if(!item)return res.status(404).json({success:false,message:'Không tìm thấy lệnh sản xuất.'}); res.json({success:true,message:'Đã phân công lệnh cho công nhân.',data:item}); } catch(e){next(e)}
};
