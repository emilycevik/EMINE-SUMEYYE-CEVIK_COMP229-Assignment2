// backend/controllers/contactController.js
import Contact from "../models/Contact.js";

// GET /api/contacts  → get all
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/contacts/:id  → get by id
export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.status(200).json(contact);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/contacts  → create
export const addContact = async (req, res) => {
  try {
    const { firstname, lastname, email } = req.body;
    if (!firstname || !lastname || !email) {
      return res.status(400).json({ message: "firstname, lastname, email are required" });
    }
    const contact = await Contact.create({ firstname, lastname, email });
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/contacts/:id  → update by id
export const updateContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.status(200).json(contact);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/contacts/:id  → delete one
export const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ message: "Contact not found" });
    res.status(200).json({ message: "Contact deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/contacts  → delete all
export const deleteAllContacts = async (req, res) => {
  try {
    const result = await Contact.deleteMany();
    res.status(200).json({ message: `Deleted ${result.deletedCount} contacts` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
