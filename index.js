const express = require("express");
const app = express();
const http = require("http").createServer(app);

// Cors policy taaki tumhari app connect ho sake
const io = require("socket.io")(http, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("Device connect hua: " + socket.id);

  // Jab phone se koi signal aaye, wo dusre phone ko bhej do
  socket.on("signal", (data) => {
    socket.broadcast.emit("signal", data);
  });
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => {
  console.log(`Server port ${PORT} par chal raha hai`);
});