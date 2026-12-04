import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

// Needs a running, migrated database. It removes what it creates.
describe('Vendors, categories and users (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let locationId: number;
  let adminId: number;
  let admin: string;
  let buyer: string;
  let buyerId: number;
  let vendorId: number;

  const run = Date.now();
  const password = 'test-password-1';
  const server = () => request(app.getHttpServer());
  const bearer = (token: string) => `Bearer ${token}`;
  const shop = () => ({
    businessName: `Greens ${run}`,
    phone: '0712345678',
    locationId,
    latitude: -0.283,
    longitude: 36.07,
  });

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
    const county = await prisma.location.create({
      data: { name: `Vendor test county ${run}`, level: 'COUNTY' },
    });
    locationId = county.id;

    // Nobody can register as ADMIN, so the test writes one to the database.
    const email = `admin-${run}@example.test`;
    const created = await prisma.user.create({
      data: {
        name: 'Test admin',
        email,
        password: await bcrypt.hash(password, 10),
        role: 'ADMIN',
        locationId,
      },
    });
    adminId = created.id;
    admin = (await server().post('/auth/login').send({ email, password })).body
      .accessToken;

    const registered = await server()
      .post('/auth/register')
      .send({
        name: 'Wanjiru',
        email: `wanjiru-${run}@example.test`,
        password,
        locationId,
      });
    buyer = registered.body.accessToken;
    buyerId = registered.body.user.id;
  });

  afterAll(async () => {
    await prisma.vendor.deleteMany({ where: { locationId } });
    await prisma.user.deleteMany({ where: { locationId } });
    await prisma.category.deleteMany({
      where: { name: { endsWith: `${run}` } },
    });
    await prisma.location.delete({ where: { id: locationId } });
    await app.close();
  });

  it('lists one level of locations, and refuses an unknown parent', async () => {
    const counties = await server().get('/locations').expect(200);
    expect(counties.body.map((c: { id: number }) => c.id)).toContain(
      locationId,
    );
    await server()
      .get(`/locations?parentId=${locationId}`)
      .expect(200)
      .expect([]);
    await server().get('/locations?parentId=999999999').expect(404);
  });

  it('refuses an application without a login or with a bad point', async () => {
    await server().post('/vendors').send(shop()).expect(401);
    await server()
      .post('/vendors')
      .set('Authorization', bearer(buyer))
      .send({ ...shop(), latitude: 120 })
      .expect(400);
  });

  it('turns a buyer into a PENDING vendor, once', async () => {
    const res = await server()
      .post('/vendors')
      .set('Authorization', bearer(buyer))
      .send({ ...shop(), status: 'APPROVED' })
      .expect(201);
    expect(res.body.status).toBe('PENDING');
    vendorId = res.body.id;
    const me = await server()
      .get('/auth/me')
      .set('Authorization', bearer(buyer));
    expect(me.body.role).toBe('VENDOR');
    await server()
      .post('/vendors')
      .set('Authorization', bearer(buyer))
      .send(shop())
      .expect(409);
    await server()
      .get('/vendors/me')
      .set('Authorization', bearer(buyer))
      .expect(200);
  });

  it('keeps vendors out of the admin routes', async () => {
    await server()
      .patch(`/admin/vendors/${vendorId}`)
      .set('Authorization', bearer(buyer))
      .send({ status: 'APPROVED' })
      .expect(403);
    await server()
      .get('/admin/users')
      .set('Authorization', bearer(buyer))
      .expect(403);
  });

  it('refuses a rejection with no reason, then approves', async () => {
    const waiting = await server()
      .get('/admin/vendors?limit=50')
      .set('Authorization', bearer(admin))
      .expect(200);
    expect(waiting.body.total).toBeGreaterThan(0);
    await server()
      .patch(`/admin/vendors/${vendorId}`)
      .set('Authorization', bearer(admin))
      .send({ status: 'REJECTED' })
      .expect(400);
    const approved = await server()
      .patch(`/admin/vendors/${vendorId}`)
      .set('Authorization', bearer(admin))
      .send({ status: 'APPROVED' })
      .expect(200);
    expect(approved.body.status).toBe('APPROVED');
    expect(approved.body.user).not.toHaveProperty('password');
  });

  it('lets an admin create, rename and delete a category', async () => {
    const name = `Honey ${run}`;
    const send = () =>
      server()
        .post('/admin/categories')
        .set('Authorization', bearer(admin))
        .send({ name });
    const { body } = await send().expect(201);
    await send().expect(409);
    await server()
      .patch(`/admin/categories/${body.id}`)
      .set('Authorization', bearer(admin))
      .send({ name: `Raw honey ${run}` })
      .expect(200);
    await server()
      .delete(`/admin/categories/${body.id}`)
      .set('Authorization', bearer(admin))
      .expect(204);
    await server()
      .delete(`/admin/categories/${body.id}`)
      .set('Authorization', bearer(admin))
      .expect(404);
  });

  it('lets an admin suspend a user, but not themselves', async () => {
    await server()
      .patch(`/admin/users/${adminId}`)
      .set('Authorization', bearer(admin))
      .send({ isActive: false })
      .expect(400);
    const res = await server()
      .patch(`/admin/users/${buyerId}`)
      .set('Authorization', bearer(admin))
      .send({ isActive: false })
      .expect(200);
    expect(res.body).not.toHaveProperty('password');
    await server()
      .get('/vendors/me')
      .set('Authorization', bearer(buyer))
      .expect(403);
  });
});
