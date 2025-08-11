import request from 'supertest';
import { expect } from 'chai';
import app, { server } from '../src/index.js';
import { db } from '../src/stores.js';

describe('Adoptions router', () => {
  let userId, petId;

  before(() => {
    // Reset in-memory DB
    db.users.length = 0;
    db.pets.length = 0;
    db.adoptions.length = 0;
  });

  after((done) => {
    server.close(done);
  });

  it('should create a user', async () => {
    const res = await request(app).post('/api/users').send({ name: 'Ana', email: 'ana@test.com' });
    expect(res.status).to.equal(201);
    expect(res.body.payload).to.have.property('id');
    userId = res.body.payload.id;
  });

  it('should create a pet', async () => {
    const res = await request(app).post('/api/pets').send({ name: 'Michi', species: 'cat' });
    expect(res.status).to.equal(201);
    expect(res.body.payload).to.have.property('id');
    expect(res.body.payload.adopted).to.equal(false);
    petId = res.body.payload.id;
  });

  it('should create an adoption', async () => {
    const res = await request(app).post('/api/adoptions').send({ userId, petId });
    expect(res.status).to.equal(201);
    expect(res.body.payload).to.include.keys('id', 'userId', 'petId', 'date');
  });

  it('should not allow adopting the same pet twice', async () => {
    const res = await request(app).post('/api/adoptions').send({ userId, petId });
    expect(res.status).to.equal(409);
  });

  it('should list adoptions', async () => {
    const res = await request(app).get('/api/adoptions');
    expect(res.status).to.equal(200);
    expect(res.body.payload).to.be.an('array');
    expect(res.body.payload.length).to.be.greaterThan(0);
  });
});
