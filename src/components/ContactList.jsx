import ContactCard from "./ContactCard";

export default function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return <p className="empty"> No contacts found.</p>;
  }

  return (
    <div className="list">
      {contacts.map((c) => (
        <ContactCard key={c.id} contact={c} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
