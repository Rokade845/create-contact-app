const express = require('express');
const { body } = require('express-validator');
const Contact = require('../models/Contact');
const { validateContact } = require('../middleware/validation');

const router = express.Router();

// Get all contacts with pagination
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const offset = (page - 1) * limit;

    const [contacts, totalCount] = await Promise.all([
      Contact.getAll(limit, offset),
      Contact.getCount()
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    res.json({
      contacts,
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new contact
router.post('/', validateContact, async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    res.status(201).json(contact);
  } catch (error) {
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Delete contact
router.delete('/:id', async (req, res) => {
  try {
    const result = await Contact.delete(req.params.id);
    
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Contact not found' });
    }
    
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;