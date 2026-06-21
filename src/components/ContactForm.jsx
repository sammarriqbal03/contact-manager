import { useState, useEffect } from "react";

const empty = { name: "", email: "", phone: "" };

export default function ContactForm({ onSave, editing, onCancel }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  // Fill form in edit mode
  useEffect(() => {
    setForm(
      editing
        ? {
            name: editing.name,
            email: editing.email,
            phone: editing.phone,
          }
        : empty
    );
    setErrors({});
  }, [editing]);

  // Validation
  const validate = () => {
    const e = {};

    if (!form.name.trim()) {
      e.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Invalid email address";
    }

    if (!/^[0-9+\s-]{7,15}$/.test(form.phone)) {
      e.phone = "Invalid phone number";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    onSave(form);
    setForm(empty);
  };

  const change = (field) => (ev) =>
    setForm({ ...form, [field]: ev.target.value });

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>{editing ? "✏️ Edit Contact" : "➕ Add Contact"}</h2>

      {/* Name */}
      <label>Name</label>
      <input value={form.name} onChange={change("name")} />
      {errors.name && <span className="error">{errors.name}</span>}

      {/* Email */}
      <label>Email</label>
      <input value={form.email} onChange={change("email")} />
      {errors.email && <span className="error">{errors.email}</span>}

      {/* Phone */}
      <label>Phone</label>
      <input value={form.phone} onChange={change("phone")} />
      {errors.phone && <span className="error">{errors.phone}</span>}

      {/* Buttons */}
      <div className="form-actions">
        <button type="submit" className="btn primary">
          {editing ? "Update" : "Save"}
        </button>

        {editing && (
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}