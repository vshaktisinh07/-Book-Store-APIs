let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: '1984', author: 'George Orwell', year: 1949 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 }
];
let nextId = 4;

exports.getAll = () => books;
exports.getById = (id) => books.find(b => b.id === id);
exports.create = ({ title, author, year }) => {
  const book = { id: nextId++, title, author, year };
  books.push(book);
  return book;
};
exports.update = (id, updates) => {
  const book = books.find(b => b.id === id);
  if (!book) return null;
  Object.assign(book, updates);
  return book;
};
exports.delete = (id) => {
  const idx = books.findIndex(b => b.id === id);
  if (idx === -1) return false;
  books.splice(idx, 1);
  return true;
};
exports.search = (q) => {
  const s = q.toLowerCase();
  return books.filter(b => b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s));
};
exports.reset = () => { books = []; nextId = 1; };
