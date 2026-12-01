import express, { NextFunction, Request, Response } from "express";
import authRoutes from "./routes/auth.js";
import { connectKafka } from "./producer.js";

const app = express();

app.use(express.json());
connectKafka()
app.use("/api/auth", authRoutes);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({
    success: false,
    message,
  });
});

export default app;