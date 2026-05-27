import request from 'supertest';
import { app } from '../src/app';

describe('TaskFlow API', () => {
  it('should return health status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
  });

  it('should create a task', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({ title: 'Estudar DevOps' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Estudar DevOps');
    expect(response.body.completed).toBe(false);
  });

  it('should list tasks', async () => {
    const response = await request(app).get('/tasks');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should not create task without title', async () => {
    const response = await request(app)
      .post('/tasks')
      .send({});

    expect(response.status).toBe(400);
  });
});
