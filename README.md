# Book Store API

Simple Book Store REST API built with Express (in-memory storage).

Quick start

Install dependencies:

```bash
npm install
```

Run in development (requires `nodemon`):

```bash
npm run dev
```

Run tests:

```bash
npm test
```

API Endpoints

- `GET /books` — list books (optional `?q=` search)
- `GET /books/:id` — get a book
- `POST /books` — create a book (body: `title`, `author`, `year`)
- `PUT /books/:id` — update a book
- `DELETE /books/:id` — delete a book
