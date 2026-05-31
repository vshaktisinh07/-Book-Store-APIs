require('dotenv').config();
const express = require('express');
const booksRouter = require('./routes/books');

const app = express();
app.use(express.json());
app.use('/books', booksRouter);

const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
if (require.main === module) {
  app.listen(PORT, () => console.log(`Book Store API running on ${BASE_URL}`));
}

module.exports = app;
