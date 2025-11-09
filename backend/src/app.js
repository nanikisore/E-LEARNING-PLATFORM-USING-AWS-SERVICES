import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js"; // ✅ add this

dotenv.config();
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
connectDB();

// ✅ Register routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes); // 👈 Mount here!

app.get("/", (req, res) => res.send("LMS Backend Running ✅"));

export default app;
