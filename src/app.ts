import express, { type Request, type Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import routes from "./routes";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan("combined"));

// Default route
app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Zap-AI!");
});

app.use("/api", routes);

export default app;
