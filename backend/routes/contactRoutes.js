// backend/routes/contactRoutes.js
import express from "express";
import {
  getContacts,
  getContactById,
  addContact,
  updateContact,
  deleteContact,
  deleteAllContacts,
} from "../controllers/contactController.js";

const router = express.Router();

router.route("/")
  .get(getContacts)        // GET /api/contacts
  .post(addContact)        // POST /api/contacts
  .delete(deleteAllContacts); // DELETE /api/contacts

router.route("/:id")
  .get(getContactById)     // GET /api/contacts/:id
  .put(updateContact)      // PUT /api/contacts/:id
  .delete(deleteContact);  // DELETE /api/contacts/:id

export default router;
