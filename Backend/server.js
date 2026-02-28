const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

let contacts = [];

// Obtener todos los contactos
app.get("/api/contacts", (req, res) => {
  res.json(contacts);
});

// Crear contacto
app.post("/api/contacts", (req, res) => {
  const { name, phone } = req.body;

  const newContact = {
    id: Date.now(),
    name,
    phone,
  };

  contacts.push(newContact);
  res.status(201).json(newContact);
});

// Eliminar contacto
app.delete("/api/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  contacts = contacts.filter((c) => c.id !== id);
  res.json({ message: "Eliminado" });
});

// Actualizar contacto
app.put("/api/contacts/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, phone } = req.body;

  contacts = contacts.map((c) =>
    c.id === id ? { ...c, name, phone } : c
  );

  res.json({ message: "Actualizado" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});