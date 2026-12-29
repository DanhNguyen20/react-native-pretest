const Log = require("../models/ProductionLog");
const Operation = require("../models/Operation");
exports.list = async (req, res, next) => {
  try {
    const q = {};
    if (req.query.order) q.order = req.query.order;
    if (req.query.workCenter) q.workCenter = req.query.workCenter;
    if (req.query.from || req.query.to) {
      q.reportDate = {};
      if (req.query.from) q.reportDate.$gte = new Date(req.query.from);
      if (req.query.to) q.reportDate.$lte = new Date(req.query.to);
    }
    res.json({ success: true, data: await Log.find(q).populate("order", "orderCode productName").populate("workCenter", "name centerCode").populate("reportedBy", "fullName").sort({ reportDate: -1 }) });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const { order, operation, workCenter, goodQuantity, defectQuantity = 0 } = req.body;
    if (!order || !workCenter || Number(goodQuantity) < 0 || Number(defectQuantity) < 0)
      return res.status(400).json({ success: false, message: "Thông tin báo cáo sản lượng không hợp lệ." });
    const log = await Log.create({ ...req.body, reportedBy: req.user._id });
    if (operation) {
      const op = await Operation.findById(operation);
      if (op) {
        op.completedQuantity += Number(goodQuantity) + Number(defectQuantity);
        if (op.completedQuantity >= op.plannedQuantity) op.status = "completed";
        else if (op.completedQuantity > 0) op.status = "in_progress";
        await op.save();
      }
    }
    res.status(201).json({ success: true, message: "Đã ghi nhận sản lượng.", data: log });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const log = await Log.findByIdAndDelete(req.params.id);
    if (!log) return res.status(404).json({ success: false, message: "Không tìm thấy báo cáo." });
    res.json({ success: true, message: "Đã xóa báo cáo." });
  } catch (e) { next(e); }
};
