const express = require("express");
const http = require("http");
const socketio = require("socket.io");

const app = express();
app.use(express.json());

const server = http.createServer(app);
const io = socketio(server, {
  cors: { origin: "*" }
});

io.on("connection", socket => {
  console.log("User connected");

  socket.on("sendMessage", msg => {
    io.emit("receiveMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

app.get("/", (req, res) => {
  res.send("MNP Personalized Backend Running");
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
