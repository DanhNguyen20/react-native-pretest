const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  centerCode: { type: String, required: true, unique: true, trim: true },
  name: { type: String, required: true, trim: true },
  teamName: { type: String, required: true, trim: true },
  machineName: { type: String, required: true, trim: true },
  capacityPerShift: { type: Number, required: true, min: 1 },
  shiftsPerDay: { type: Number, default: 1, min: 1, max: 3 },
  efficiency: { type: Number, default: 100, min: 1, max: 150 },
  status: { type: String, enum: ["available", "busy", "maintenance"], default: "available" },
  location: String
}, { timestamps: true });
module.exports = mongoose.model("WorkCenter", schema);
