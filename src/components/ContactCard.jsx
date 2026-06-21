export default function ContactCard({ contact, onEdit, onDelete }) {
 
  const initials = contact.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="card contact-card">
      <div className="avatar">{initials}</div>
      <div className="info">
        <h3>{contact.name}</h3>
        <p>📧 {contact.email}</p>
        <p>📞 {contact.phone}</p>
      </div>
      <div className="actions">
        <button className="btn small" onClick={() => onEdit(contact)}>✏️</button>
        <button className="btn small danger" onClick={() => onDelete(contact.id)}>🗑️</button>
      </div>
    </div>
  );
}
