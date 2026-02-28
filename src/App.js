import { useEffect, useMemo, useState } from "react";
import ContactForm from "./components/ContactForm";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [search, setSearch] = useState("");

  // 1) Cargar contactos desde el backend al iniciar
  useEffect(() => {
    const cargarContactos = async () => {
      const res = await fetch("/api/contacts");
      const data = await res.json();
      setContacts(data);
    };

    cargarContactos();
  }, []);

  // Helper para recargar lista (lo usaremos después de crear/editar/eliminar)
  const recargarContactos = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
  };

  // 2) Guardar (crear o actualizar) usando backend
  const onSave = async (contact) => {
    // EDITAR (PUT)
    if (editingContact) {
      await fetch(`/api/contacts/${editingContact.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });

      setEditingContact(null);
      await recargarContactos();
      return;
    }

    // CREAR (POST)
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact),
    });

    await recargarContactos();
  };

  // 3) Eliminar usando backend
  const onDelete = async (id) => {
    const ok = window.confirm("¿Seguro que quieres eliminar este contacto?");
    if (!ok) return;

    await fetch(`/api/contacts/${id}`, { method: "DELETE" });

    if (editingContact?.id === id) setEditingContact(null);
    await recargarContactos();
  };

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q)
    );
  }, [contacts, search]);

  return (
    <div style={{ padding: 20, maxWidth: 720, margin: "0 auto" }}>
      <h1>CRUD Directorio</h1>

      <ContactForm
        onSave={onSave}
        editingContact={editingContact}
        onCancelEdit={() => setEditingContact(null)}
      />

      <hr style={{ margin: "16px 0" }} />

      <input
        type="text"
        placeholder="Buscar por nombre o teléfono..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: "100%", padding: 8, marginBottom: 12 }}
      />

      {filteredContacts.length === 0 ? (
        <p>No hay contactos aún.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 10 }}>
          {filteredContacts.map((c) => (
            <li
              key={c.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 10,
                padding: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 700 }}>{c.name}</div>
                <div>{c.phone}</div>
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setEditingContact(c)}
                style={{
                  backgroundColor: "yellow",
                  color: "white",
                  border: "none",
                  padding: "8x 12x",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: 700,
                  }}
                  >
                    Editar</button>
                <button 
                onClick={() => onDelete(c.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border:"none",
                  padding:"8px 12px",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontWeight: 700,
                }}
                >
                  Eliminar</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;