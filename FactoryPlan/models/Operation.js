const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: "ProductionOrder", required: true },
  workCenter: { type: mongoose.Schema.Types.ObjectId, ref: "WorkCenter", required: true },
  stepNumber: { type: Number, required: true, min: 1 },
  name: { type: String, required: true, trim: true },
  plannedQuantity: { type: Number, required: true, min: 1 },
  completedQuantity: { type: Number, default: 0, min: 0 },
  plannedStart: { type: Date, required: true },
  plannedEnd: { type: Date, required: true },
  actualStart: Date,
  actualEnd: Date,
  status: { type: String, enum: ["waiting", "in_progress", "completed", "blocked"], default: "waiting" },
  note: String
}, { timestamps: true });
schema.index({ order: 1, stepNumber: 1 }, { unique: true });
module.exports = mongoose.model("Operation", schema);
