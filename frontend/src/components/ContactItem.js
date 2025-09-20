import React, { useState } from 'react';

const ContactItem = ({ contact, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
      setIsDeleting(true);
      try {
        await onDelete(contact.id);
      } catch (error) {
        console.error('Error deleting contact:', error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const formatPhone = (phone) => {
    return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
  };

  return (
    <div className="contact-item">
      <div className="contact-info">
        <div className="contact-avatar">
          {contact.name.charAt(0).toUpperCase()}
        </div>
        <div className="contact-details">
          <h3 className="contact-name">{contact.name}</h3>
          <p className="contact-email">📧 {contact.email}</p>
          <p className="contact-phone">📱 {formatPhone(contact.phone)}</p>
        </div>
      </div>
      <div className="contact-actions">
        <button
          onClick={handleDelete}
          className="delete-btn"
          disabled={isDeleting}
          title="Delete contact"
        >
          {isDeleting ? '⏳' : '🗑️'}
        </button>
      </div>
    </div>
  );
};

export default ContactItem;