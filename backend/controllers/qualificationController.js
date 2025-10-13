import Qualification from "../models/Qualification.js";

// GET all
export const getQualifications = async (req, res) => {
  const list = await Qualification.find();
  res.json(list);
};

// GET by id
export const getQualificationById = async (req, res) => {
  const item = await Qualification.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Qualification not found" });
  res.json(item);
};

// POST create
export const createQualification = async (req, res) => {
  const newItem = await Qualification.create(req.body);
  res.status(201).json(newItem);
};

// PUT update
export const updateQualification = async (req, res) => {
  const updated = await Qualification.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  if (!updated) return res.status(404).json({ message: "Qualification not found" });
  res.json(updated);
};

// DELETE one
export const deleteQualification = async (req, res) => {
  const removed = await Qualification.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).json({ message: "Qualification not found" });
  res.json({ message: "Qualification deleted" });
};

// DELETE all
export const deleteAllQualifications = async (req, res) => {
  await Qualification.deleteMany();
  res.json({ message: "All qualifications deleted" });
};
