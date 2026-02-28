import { useEffect, useState } from "react";

export default function ContactForm({ onSave, editingContact, onCancelEdit }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name);
      setPhone(editingContact.phone);
    } else {
      setName("");
      setPhone("");
    }
  }, [editingContact]);

  const handleSubmit = (evento) => {
    evento.preventDefault();

    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !cleanPhone) {
      alert("Nombre y teléfono son obligatorios.");
      return;
    }

    onSave({ name: cleanName, phone: cleanPhone });

    // limpiar solo si NO estás editando (cuando editas, App lo pondrá en null)
    if (!editingContact) {
      setName("");
      setPhone("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 20, maxWidth: 500}}>
      <input
        type="text"
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Teléfono"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <div style={{ display: "flex", gap: 8 }}>
        <button
          type="submit"
          style={{
          backgroundColor: editingContact ? "#f59e0b" : "#2563eb",
          color: "white",
          border: "none",
          padding: "10px 14px",
          borderRadius: 10,
          cursor: "pointer",
          fontWeight: 700,
        }}
        >
        {editingContact ? "Actualizar" : "Agregar"}
        </button>

        {editingContact && (
          <button 
          type="button" 
          onClick={onCancelEdit}
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 14px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 700,  
          }}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}