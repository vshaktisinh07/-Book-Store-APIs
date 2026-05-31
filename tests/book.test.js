const request = require('supertest');
const app = require('../src/index');
const Book = require('../src/models/bookModel');

beforeEach(() => { Book.reset(); });

test('create, list, get, update, delete book', async () => {
  const createRes = await request(app).post('/books').send({ title: 'Test', author: 'Me', year: 2020 });
  expect(createRes.statusCode).toBe(201);
  expect(createRes.body.id).toBeDefined();

  const listRes = await request(app).get('/books');
  expect(listRes.statusCode).toBe(200);
  expect(listRes.body.length).toBe(1);

  const id = createRes.body.id;
  const getRes = await request(app).get(`/books/${id}`);
  expect(getRes.statusCode).toBe(200);
  expect(getRes.body.title).toBe('Test');

  const updateRes = await request(app).put(`/books/${id}`).send({ title: 'Updated' });
  expect(updateRes.statusCode).toBe(200);
  expect(updateRes.body.title).toBe('Updated');

  const deleteRes = await request(app).delete(`/books/${id}`);
  expect(deleteRes.statusCode).toBe(204);

  const finalList = await request(app).get('/books');
  expect(finalList.body.length).toBe(0);
});
