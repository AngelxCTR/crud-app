const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Base de datos temporal
let users = [];

// =========================
// GET -> Obtener usuarios
// =========================
app.get("/users", (req, res) => {
  res.json(users);
});

// =========================
// POST -> Crear usuario
// =========================
app.post("/users", (req, res) => {
  const user = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
  };

  users.push(user);

  res.json({
    message: "Usuario agregado",
    user,
  });
});

// =========================
// PUT -> Actualizar usuario
// =========================
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      message: "Usuario no encontrado",
    });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json({
    message: "Usuario actualizado",
    user,
  });
});

// =========================
// DELETE -> Eliminar usuario
// =========================
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.filter((u) => u.id !== id);

  res.json({
    message: "Usuario eliminado",
  });
});

// =========================
// Iniciar servidor
// =========================
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});