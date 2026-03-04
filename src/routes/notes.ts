import express from 'express';
import { users, notes } from '../dataStore.js';
import { validateNoteFields } from '../utils/validation.js';

const notesRouter = express.Router();

notesRouter.get('/notes', (req, res) => {
  if (!req.user) return res.status(401).json({ msg: 'Unauthorized' });

  const userId = req.user.userId;
  const userNotes = notes.filter((n) => n.userId === userId);
  return res.status(200).json(userNotes);
});

notesRouter.post('/notes', (req, res) => {
  if (!req.user) return res.status(401).json({ msg: 'Unauthorized' });

  const { title, content } = req.body;
  const error = validateNoteFields(title, content);
  if (error) return res.status(400).json({ msg: error });

  const note = {
    id: notes.length + 1,
    userId: req.user.userId,
    title,
    content,
  };
  notes.push(note);
  return res.status(201).json({ msg: 'note created' });
});

notesRouter.put('/notes/:id', (req, res) => {
  if (!req.user) return res.status(401).json({ msg: 'Unauthorized' });

  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);
  if (!note) return res.status(404).json({ msg: 'Note not found' });

  if (note.userId !== req.user.userId)
    return res.status(403).json({ msg: 'User not found' });

  const { title, content } = req.body;
  const error = validateNoteFields(title, content);
  if (error) return res.status(400).json({ msg: error });

  note.title = title;
  note.content = content;
  return res.status(200).json({ msg: 'Note successfully edited' });
});

notesRouter.delete('/notes/:id', (req, res) => {
  if (!req.user) return res.status(401).json({ msg: 'Unauthorized' });

  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);
  if (!note) return res.status(404).json({ msg: 'Note not found' });

  if (note.userId !== req.user.userId)
    return res.status(403).json({ msg: 'User not found' });

  const index = notes.findIndex((n) => n.id === id);
  if (index !== -1) notes.splice(index, 1);

  res.status(200).json({ msg: 'Note successfully deleted' });
});

export { notesRouter };

