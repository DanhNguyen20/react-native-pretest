const WorkCenter = require("../models/WorkCenter");
exports.list = async (req, res, next) => {
  try {
    const q = {};
    if (req.query.status) q.status = req.query.status;
    if (req.query.search) q.$or = [{ name: new RegExp(req.query.search, "i") }, { centerCode: new RegExp(req.query.search, "i") }, { teamName: new RegExp(req.query.search, "i") }];
    res.json({ success: true, data: await WorkCenter.find(q).sort({ centerCode: 1 }) });
  } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try {
    const item = await WorkCenter.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy tổ máy." });
    res.json({ success: true, data: item });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try { res.status(201).json({ success: true, data: await WorkCenter.create(req.body) }); }
  catch (e) { if (e.code === 11000) return res.status(409).json({ success: false, message: "Mã tổ máy đã tồn tại." }); next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const item = await WorkCenter.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy tổ máy." });
    res.json({ success: true, data: item });
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const item = await WorkCenter.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Không tìm thấy tổ máy." });
    res.json({ success: true, message: "Đã xóa tổ máy." });
  } catch (e) { next(e); }
};
