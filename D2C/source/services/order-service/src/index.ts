// Starts the order service.
import express, { type ErrorRequestHandler } from "express";
import { routes } from "./routes";

const app = express();
app.use(express.json());
app.use(routes);

// Unexpected errors: log the details, send the caller a plain message.
const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error.type === "entity.parse.failed") {
    res.status(400).json({ error: "Request body is not valid JSON" });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
};
app.use(handleError);

const port = Number(process.env.ORDER_SERVICE_PORT ?? 4003);
app.listen(port, () => console.log(`order-service running on http://localhost:${port}`));
