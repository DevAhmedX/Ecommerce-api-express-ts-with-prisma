import express, { Express } from "express";
import { PORT } from "./secrets";
import rootRouter from "./routes/rootRouter";
import { errorMiddleware } from "./middlewares/errors";

const app: Express = express();
app.use(express.json());
app.use("/", rootRouter);
app.use(errorMiddleware);

app.listen(PORT, () => console.log(`server on :${PORT}`));
