const Order = require("../models/ProductionOrder");
const WorkCenter = require("../models/WorkCenter");
const Operation = require("../models/Operation");
const Log = require("../models/ProductionLog");
exports.summary = async (req, res, next) => {
  try {
    const [orders, centers, operations, production] = await Promise.all([
      Order.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      WorkCenter.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Operation.countDocuments({ status: { $in: ["waiting", "in_progress", "blocked"] } }),
      Log.aggregate([{ $group: { _id: null, good: { $sum: "$goodQuantity" }, defect: { $sum: "$defectQuantity" } } }])
    ]);
    res.json({ success: true, data: {
      orderStatus: orders, workCenterStatus: centers, activeOperations: operations,
      production: production[0] || { good: 0, defect: 0 }
    }});
  } catch (e) { next(e); }
};
