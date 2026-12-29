const Operation = require("../models/Operation");
exports.list = async (req, res, next) => {
  try {
    const q = {};
    if (req.query.order) q.order = req.query.order;
    if (req.query.workCenter) q.workCenter = req.query.workCenter;
    if (req.query.status) q.status = req.query.status;
    res.json({ success: true, data: await Operation.find(q).populate("order", "orderCode productName").populate("workCenter", "centerCode name").sort({ plannedStart: 1 }) });
  } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try {
    const item = await Operation.findById(req.params.id).populate("order").populate("workCenter");
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy công đoạn." });
    res.json({ success: true, data: item });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await Operation.create(req.body) }); }
  catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const item = await Operation.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy công đoạn." });
    res.json({ success: true, data: item });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const item = await Operation.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy công đoạn." });
    res.json({ success: true, message: "Đã xóa công đoạn." });
  } catch (e) { next(e); }
};
