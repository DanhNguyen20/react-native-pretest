require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");
const methodOverride = require("method-override");
const morgan = require("morgan");
const path = require("path");

const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.get("/health", (req, res) => res.status(200).json({ ok: true, service: "factory-plan", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" }));
app.set("trust proxy", 1);
app.use(session({
  secret: process.env.SESSION_SECRET || "factory-plan-session-secret",
  resave: false, saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 8 * 60 * 60 * 1000 }
}));
app.use(flash());
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.use("/", require("./routes/webRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/shopfloor", require("./routes/shopfloorRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/work-centers", require("./routes/workCenterRoutes"));
app.use("/api/operations", require("./routes/operationRoutes"));
app.use("/api/production-logs", require("./routes/productionLogRoutes"));

app.use((req, res) => {
  if (req.originalUrl.startsWith("/api/")) return res.status(404).json({ success: false, message: "Không tìm thấy API." });
  res.status(404).render("error", { title: "Không tìm thấy trang", message: "Trang bạn yêu cầu không tồn tại." });
});
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || (err.name === "CastError" || err.name === "ValidationError" ? 400 : 500);
  if (req.originalUrl.startsWith("/api/")) return res.status(status).json({ success: false, message: status === 400 ? "Dữ liệu hoặc ID không hợp lệ." : (err.message || "Lỗi máy chủ.") });
  req.flash("error", err.message || "Đã xảy ra lỗi.");
  res.status(status).render("error", { title: "Có lỗi xảy ra", message: err.message || "Lỗi máy chủ." });
});

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI. Add your MongoDB Atlas connection string to the .env file.");
  process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Factory Plan running at http://localhost:${PORT}`));
  })
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
