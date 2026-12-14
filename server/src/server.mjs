import express from "express";
import { Server } from "socket.io";
import dotenv from "dotenv";
import http from "http";

dotenv.config();
const port = process.env.PORT;

const app = express();

app.use("/health", (req, res) => {
  res.send("Health");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["post", "get"],
  },
});

io.on("connection", (socket) => {
  console.log("connect", socket.id);
});

server.listen(port, () => {
  console.log(`Server running port:${port}`);
});
