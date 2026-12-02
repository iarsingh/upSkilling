// Starts the gateway: the only public service. It checks the login token,
// then forwards the request to the service that owns the path.
import express from "express";
import { checkLogin } from "./check-login";
import { routes } from "./routes";

const app = express();
app.use("/api", checkLogin);
app.use(routes);
app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

const port = Number(process.env.GATEWAY_PORT ?? 4000);
app.listen(port, () => console.log(`gateway running on http://localhost:${port}`));
