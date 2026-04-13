import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import mongoose from "mongoose";
import routes from "./routes";
import dotenv from "dotenv";
import path from "path";
import NotFoundError from "./errors/not-found-error";
import errorsHandler from "./middlewares/error-handler";
import { errorLogger, requestLogger } from "./middlewares/logger";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

// Логгер запросов
app.use(requestLogger);

// Роут
app.use("/", routes);

mongoose
  .connect(process.env.DB_ADDRESS || "mongodb://127.0.0.1:27017/weblarek")
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("Connection error: ", error));

app.get("/", (req: Request, res: Response) => {
  res.send("Server is running");
});

app.use("*", (req: Request, res: Response, next: NextFunction) => {
  next(new NotFoundError("Маршрут не найден"));
});

// Логгер ошибок
app.use(errorLogger);

// всегда последний!!
app.use(errorsHandler);

app.listen(PORT, () => {
  console.log(`port ${PORT}`);
});
