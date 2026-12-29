const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "ProductionOrder", required: true },
  operation: { type: mongoose.Schema.Types.ObjectId, ref: "Operation" },
  workCenter: { type: mongoose.Schema.Types.ObjectId, ref: "WorkCenter", required: true },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  goodQuantity: { type: Number, required: true, min: 0 },
  defectQuantity: { type: Number, default: 0, min: 0 },
  reportDate: { type: Date, default: Date.now },
  shift: { type: String, enum: ["shift_1", "shift_2", "shift_3"], default: "shift_1" },
  note: String
}, { timestamps: true });
module.exports = mongoose.model("ProductionLog", schema);
