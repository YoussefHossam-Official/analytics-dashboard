import dotenv from "dotenv";
dotenv.config();
import express from "express";
import http from "http";
import { Server } from "socket.io";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { connect } from "./config/db.js";
import eventRoutes from "./modules/events/routes.js";
import alertRoutes from "./modules/alerts/routes.js";

await connect();
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use((req, _res, next) => { req.io = io; next(); });
app.use(express.static("public"));

app.get("/api/health", (_req,res)=>res.json({ ok:true }));
app.use("/api/events", eventRoutes);
app.use("/api/alerts", alertRoutes);

const port = process.env.PORT || 3002;
server.listen(port, () => console.log(`Analytics listening on ${port}`));
