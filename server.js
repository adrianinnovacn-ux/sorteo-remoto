const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const NOMBRES_INICIALES = [
  "Carlos", "Jackson", "Liz", "Manuel",
  "Juan", "Saúl", "Brenda", "Diana"
];

let nombres = [...NOMBRES_INICIALES];

app.use(express.static(path.join(__dirname, "Público")));

io.on("connection", (socket) => {
  socket.emit("estado", nombres);

  socket.on("borrar", (nombre) => {
    if (nombres.length <= 1) return; 
    if (!nombres.includes(nombre)) return; 
    nombres = nombres.filter((n) => n !== nombre);
    io.emit("estado", nombres); 
  });

  socket.on("reiniciar", () => {
    nombres = [...NOMBRES_INICIALES];
    io.emit("estado", nombres);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
