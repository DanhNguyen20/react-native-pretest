require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Order = require("./models/ProductionOrder");
const WorkCenter = require("./models/WorkCenter");
const Operation = require("./models/Operation");
const Log = require("./models/ProductionLog");

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/factory_plan");
  await Promise.all([User.deleteMany({}), Order.deleteMany({}), WorkCenter.deleteMany({}), Operation.deleteMany({}), Log.deleteMany({})]);
  const admin = await User.create({ fullName: "Quản trị Factory Plan", email: "admin@factory.local", password: await bcrypt.hash("123456", 12), role: "admin" });
  const planner = await User.create({ fullName: "Nguyễn Minh An", email: "planner@factory.local", password: await bcrypt.hash("123456", 12), role: "planner" });
  const operator = await User.create({ fullName: "Trần Văn Bình", email: "operator@factory.local", password: await bcrypt.hash("123456", 12), role: "operator" });
  const centers = await WorkCenter.insertMany([
    { centerCode: "WC-CAT-01", name: "Tổ cắt CNC", teamName: "Tổ cơ khí 01", machineName: "CNC Laser 3kW", capacityPerShift: 850, shiftsPerDay: 2, efficiency: 92, status: "busy", location: "Xưởng A · Khu 01" },
    { centerCode: "WC-HAN-02", name: "Tổ hàn tự động", teamName: "Tổ hàn 02", machineName: "Robot hàn MIG", capacityPerShift: 520, shiftsPerDay: 2, efficiency: 86, status: "available", location: "Xưởng A · Khu 02" },
    { centerCode: "WC-LAP-03", name: "Tổ lắp ráp", teamName: "Tổ lắp ráp 01", machineName: "Dây chuyền lắp ráp số 1", capacityPerShift: 400, shiftsPerDay: 3, efficiency: 95, status: "available", location: "Xưởng B · Khu 01" },
    { centerCode: "WC-SON-04", name: "Tổ sơn hoàn thiện", teamName: "Tổ hoàn thiện", machineName: "Buồng sơn tĩnh điện", capacityPerShift: 600, shiftsPerDay: 2, efficiency: 72, status: "maintenance", location: "Xưởng B · Khu 03" }
  ]);
  const now = new Date(), d = n => new Date(now.getTime() + n * 86400000);
  const orders = await Order.insertMany([
    { orderCode: "LSX-2026-001", productName: "Khung máy công nghiệp FZ-01", productCode: "FZ-KH-01", quantity: 1200, plannedStart: d(-2), plannedEnd: d(3), priority: "high", status: "in_progress", createdBy: planner._id, assignedTo: operator._id },
    { orderCode: "LSX-2026-002", productName: "Vỏ tủ điện điều khiển", productCode: "VT-DK-02", quantity: 800, plannedStart: d(1), plannedEnd: d(6), priority: "normal", status: "planned", createdBy: planner._id },
    { orderCode: "LSX-2026-003", productName: "Bệ đỡ động cơ M12", productCode: "BD-M12", quantity: 450, plannedStart: d(-5), plannedEnd: d(-1), priority: "urgent", status: "completed", createdBy: admin._id },
    { orderCode: "LSX-2026-004", productName: "Cụm gá lắp robot", productCode: "GL-RB-04", quantity: 300, plannedStart: d(2), plannedEnd: d(8), priority: "low", status: "draft", createdBy: planner._id }
  ]);
  const ops = await Operation.insertMany([
    { order: orders[0]._id, workCenter: centers[0]._id, stepNumber: 1, name: "Cắt phôi CNC", plannedQuantity: 1200, completedQuantity: 760, plannedStart: d(-2), plannedEnd: d(0), status: "in_progress" },
    { order: orders[0]._id, workCenter: centers[1]._id, stepNumber: 2, name: "Hàn kết cấu", plannedQuantity: 1200, completedQuantity: 0, plannedStart: d(0), plannedEnd: d(2), status: "waiting" },
    { order: orders[1]._id, workCenter: centers[2]._id, stepNumber: 1, name: "Lắp ráp vỏ tủ", plannedQuantity: 800, completedQuantity: 0, plannedStart: d(2), plannedEnd: d(5), status: "waiting" },
    { order: orders[2]._id, workCenter: centers[2]._id, stepNumber: 2, name: "Lắp cụm động cơ", plannedQuantity: 450, completedQuantity: 450, plannedStart: d(-3), plannedEnd: d(-1), status: "completed" }
  ]);
  await Log.insertMany([
    { order: orders[0]._id, operation: ops[0]._id, workCenter: centers[0]._id, reportedBy: operator._id, goodQuantity: 350, defectQuantity: 8, shift: "shift_1", note: "Ca sáng" },
    { order: orders[0]._id, operation: ops[0]._id, workCenter: centers[0]._id, reportedBy: operator._id, goodQuantity: 410, defectQuantity: 5, shift: "shift_2", note: "Ca chiều" },
    { order: orders[2]._id, operation: ops[3]._id, workCenter: centers[2]._id, reportedBy: operator._id, goodQuantity: 450, defectQuantity: 0, shift: "shift_1", note: "Hoàn thành" }
  ]);
  console.log("Seed completed.");
  console.log("Admin: admin@factory.local / 123456");
  console.log("Planner: planner@factory.local / 123456");
  console.log("Operator: operator@factory.local / 123456");
  await mongoose.disconnect();
})().catch(e => { console.error(e); process.exit(1); });
