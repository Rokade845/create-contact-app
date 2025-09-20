import React from 'react';
import ContactItem from './ContactItem';

const ContactList = ({ contacts, onDeleteContact }) => {
  if (contacts.length === 0) {
    return (
      <div className="contact-list-container">
        <h2>Contact List</h2>
        <div className="no-contacts">
          <p>📝 No contacts found</p>
          <p>Add your first contact using the form above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-list-container">
      <h2>Contact List ({contacts.length} contacts)</h2>
      <div className="contact-list">
        {contacts.map(contact => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onDelete={onDeleteContact}
          />
        ))}
      </div>
    </div>
  );
};

export default ContactList;