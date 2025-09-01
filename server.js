const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

// Configuración de Socket.IO con CORS para permitir conexiones desde cualquier origen
const io = new Server(server, {
  cors: {
    origin: "*", // permite conexiones desde cualquier frontend
    methods: ["GET", "POST"]
  }
});

// Escuchar conexiones de clientes
io.on("connection", (socket) => {
  console.log("Cliente conectado");

  // Escuchar cuando un cliente cambia un checkbox
  socket.on("toggleCheckbox", (data) => {
    // Retransmitir a todos los clientes
    io.emit("checkboxChanged", data);
  });

  socket.on("disconnect", () => {
    console.log("Cliente desconectado");
  });
});

// Puerto dinámico para Render o localhost
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
