import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { fileURLToPath } from "url";
import routes from "./routes/index.js";
import errorMiddleware from "./middleware/error.middleware.js";
import { testConnection } from "./config/database.js";
import morgan from "morgan";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is healthy",
    data: {
      uptime: process.uptime()
    }
  });
});

app.use("/api", routes);
app.use(errorMiddleware);

const startServer = async () => {
  try {
    await testConnection();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error);
    process.exit(1);
  }
};

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);

if (isDirectRun) {
  startServer();
}

export default app;
export { startServer };
