import { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import SearchBar from "./components/SearchBar";

export default function App() {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.dataset.theme = theme;
  }, [theme]);

  const saveContact = (contact) => {
    if (editing) {
      setContacts(
        contacts.map((c) =>
          c.id === editing.id ? { ...c, ...contact } : c
        )
      );
      setEditing(null);
    } else {
      setContacts([{ id: Date.now(), ...contact }, ...contacts]);
    }
  };

  // DELETE
  const deleteContact = (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  return (
    <div className="app">
      <header className="header">
        <h1>📇 Contact Manager</h1>
        <p>{contacts.length} contacts saved</p>

        <button
          className="theme-btn"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </header>

      <main className="container">
        <section className="left">
          <ContactForm
            onSave={saveContact}
            editing={editing}
            onCancel={() => setEditing(null)}
          />
        </section>

        <section className="right">
          <SearchBar value={search} onChange={setSearch} />
          <ContactList
            contacts={filtered}
            onEdit={setEditing}
            onDelete={deleteContact}
          />
        </section>
      </main>
    </div>
  );
}