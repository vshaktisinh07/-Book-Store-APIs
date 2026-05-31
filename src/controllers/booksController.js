const Book = require('../models/bookModel');

exports.listBooks = (req, res) => {
  const { q } = req.query;
  const books = q ? Book.search(q) : Book.getAll();
  res.json(books);
};

exports.getBook = (req, res) => {
  const id = Number(req.params.id);
  const book = Book.getById(id);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
};

exports.createBook = (req, res) => {
  const { title, author, year } = req.body;
  if (!title || !author) return res.status(400).json({ error: 'Missing fields' });
  const book = Book.create({ title, author, year });
  res.status(201).json(book);
};

exports.updateBook = (req, res) => {
  const id = Number(req.params.id);
  const updates = req.body;
  const book = Book.update(id, updates);
  if (!book) return res.status(404).json({ error: 'Not found' });
  res.json(book);
};

exports.deleteBook = (req, res) => {
  const id = Number(req.params.id);
  const ok = Book.delete(id);
  if (!ok) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
};
