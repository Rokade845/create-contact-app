import React, { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import Pagination from './components/Pagination';
import { getContacts, createContact, deleteContact } from './services/api';

function App() {
  const [contacts, setContacts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchContacts = async (page = 1) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await getContacts(page);
      setContacts(response.data.contacts);
      setPagination(response.data.pagination);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch contacts');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = async (contactData) => {
    try {
      await createContact(contactData);
      await fetchContacts(1); 
      setCurrentPage(1);
      return true;
    } catch (err) {
      if (err.response?.data?.error === 'Email already exists') {
        throw new Error('Email already exists');
      }
      throw new Error('Failed to add contact');
    }
  };

  const handleDeleteContact = async (contactId) => {
    try {
      await deleteContact(contactId);
      
      if (contacts.length === 1 && currentPage > 1) {
        await fetchContacts(currentPage - 1);
      } else {
        await fetchContacts(currentPage);
      }
    } catch (err) {
      setError('Failed to delete contact');
      console.error('Error deleting contact:', err);
    }
  };

  const handlePageChange = (page) => {
    fetchContacts(page);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📞 Contact Book</h1>
          <p>Manage your contacts easily</p>
        </header>

        <ContactForm onAddContact={handleAddContact} />

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading contacts...</div>
        ) : (
          <>
            <ContactList 
              contacts={contacts} 
              onDeleteContact={handleDeleteContact}
            />
            
            {pagination.totalCount > 0 && (
              <Pagination 
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;