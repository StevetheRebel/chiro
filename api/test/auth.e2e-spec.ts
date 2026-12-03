import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

// Needs a running, migrated database. It removes what it creates.
describe('Auth (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let locationId: number;

  const run = Date.now();
  const email = `amina-${run}@example.test`;
  const password = 'test-password-1';

  const server = () => request(app.getHttpServer());
  const login = (withPassword = password) =>
    server().post('/auth/login').send({ email, password: withPassword });

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
    const county = await prisma.location.create({
      data: { name: `Test county ${run}`, level: 'COUNTY' },
    });
    locationId = county.id;
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { locationId } });
    await prisma.location.delete({ where: { id: locationId } });
    await app.close();
  });

  it('registers a CONSUMER, even when the body asks for ADMIN', async () => {
    const res = await server()
      .post('/auth/register')
      .send({ name: 'Amina', email, password, locationId, role: 'ADMIN' })
      .expect(201);
    expect(res.body.user.role).toBe('CONSUMER');
    expect(res.body.user).not.toHaveProperty('password');
    expect(res.body.accessToken).toEqual(expect.any(String));
  });

  it('refuses the same email twice, in any capitals', async () => {
    await server()
      .post('/auth/register')
      .send({ name: 'A', email: email.toUpperCase(), password, locationId })
      .expect(409);
  });

  it('refuses a short password and an unknown location', async () => {
    const body = { name: 'B', email: `b-${run}@example.test` };
    await server()
      .post('/auth/register')
      .send({ ...body, password: 'short', locationId })
      .expect(400);
    await server()
      .post('/auth/register')
      .send({ ...body, password, locationId: 999999999 })
      .expect(404);
  });

  it('refuses a wrong password', async () => {
    await login('not-the-password').expect(401);
  });

  it('logs in and reads /auth/me with the token', async () => {
    const { body } = await login().expect(200);
    const me = await server()
      .get('/auth/me')
      .set('Authorization', `Bearer ${body.accessToken}`)
      .expect(200);
    expect(me.body.email).toBe(email);
    expect(me.body.location.path).toEqual([`Test county ${run}`]);
    expect(me.body.vendor).toBeNull();
    expect(me.body).not.toHaveProperty('password');
  });

  it('refuses /auth/me without a good token', async () => {
    await server().get('/auth/me').expect(401);
    await server()
      .get('/auth/me')
      .set('Authorization', 'Bearer not-a-token')
      .expect(401);
  });

  it('refuses a suspended user, at login and with an old token', async () => {
    const { body } = await login().expect(200);
    await prisma.user.update({ where: { email }, data: { isActive: false } });
    await login().expect(403);
    await server()
      .get('/auth/me')
      .set('Authorization', `Bearer ${body.accessToken}`)
      .expect(403);
  });
});
