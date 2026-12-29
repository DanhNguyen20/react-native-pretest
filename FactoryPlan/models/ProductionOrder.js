const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  orderCode: { type: String, required: true, unique: true, trim: true },
  productName: { type: String, required: true, trim: true },
  productCode: { type: String, required: true, trim: true },
  quantity: { type: Number, required: true, min: 1 },
  plannedStart: { type: Date, required: true },
  plannedEnd: { type: Date, required: true },
  actualStart: Date,
  actualEnd: Date,
  priority: { type: String, enum: ["low", "normal", "high", "urgent"], default: "normal" },
  status: { type: String, enum: ["draft", "planned", "in_progress", "paused", "completed", "cancelled"], default: "draft" },
  notes: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
}, { timestamps: true });
schema.index({ orderCode: 1 });
schema.index({ status: 1, plannedStart: 1 });
module.exports = mongoose.model("ProductionOrder", schema);
