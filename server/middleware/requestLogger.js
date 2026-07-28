import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const logDirectory = path.resolve("logs");
const logFile = path.join(logDirectory, "requests.log");

export async function requestLogger(req, res, next) {
  const logEntry = [
    new Date().toISOString(),
    req.method,
    req.originalUrl,
    req.ip
  ].join(" ");

  try {
    await mkdir(logDirectory, { recursive: true });
    await appendFile(logFile, `${logEntry}\n`, "utf-8");
  } catch (error) {
    console.error("Unable to write request log:", error.message);
  }

  next();
}