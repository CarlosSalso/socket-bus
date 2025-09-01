const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir archivos estáticos de la carpeta "public"
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Cliente conectado");

  // Escuchar cuando un cliente cambia un checkbox
  socket.on("toggleCheckbox", (data) => {
    // Retransmitir a todos los clientes (incluido el que lo envió)
    io.emit("checkboxChanged", data);
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado");
  });
});

// Arrancar servidor
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
