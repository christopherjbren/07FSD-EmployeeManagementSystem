import path from "node:path";
import { fileURLToPath } from "node:url";

import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";

import employeeApiRoutes from "./routes/employeeApiRoutes.js";
import viewRoutes from "./routes/viewRoutes.js";
import { requestLogger } from "./middleware/requestLogger.js";
import {
  errorHandler,
  notFoundHandler
} from "./middleware/errorHandler.js";

dotenv.config();

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(currentDirectory, "views"));

app.use(
  cors({
    origin: process.env.CLIENT_URL ?? "http://localhost:5173",
    credentials: true
  })
);

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use(requestLogger);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EMS API is running.",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/employees", employeeApiRoutes);
app.use("/reports", viewRoutes);

// Browsers commonly request this automatically.
// Return "No Content" instead of sending it to the 404 handler.
app.get("/favicon.ico", (req, res) => {
  res.status(204).end();
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;