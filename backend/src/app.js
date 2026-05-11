import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import featureFlagRoutes from "./routes/featureFlagRoutes.js";
import userController from "./routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
    res.send("API Running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/super-admin", superAdminRoutes);
app.use("/api/features/", featureFlagRoutes);
app.use("/api/users", userController);

export default app;