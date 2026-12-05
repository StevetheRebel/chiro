import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

// Needs a running, migrated database. It removes what it creates.
describe('Vendor products (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;
  let locationId: number;
  let categoryId: number;
  let buyer: string;
  let owner: string;
  let ownerVendorId: number;
  let other: string;
  let otherVendorId: number;
  let productId: number;

  const run = Date.now();
  const server = () => request(app.getHttpServer());
  const bearer = (token: string) => `Bearer ${token}`;
  const goods = () => ({
    name: `Sukuma ${run}`,
    categoryId,
    price: 49.5,
    stock: 10,
  });

  const register = async (name: string) => {
    const res = await server()
      .post('/auth/register')
      .send({
        name,
        email: `${name}-${run}@example.test`,
        password: 'test-password-1',
        locationId,
      })
      .expect(201);
    return res.body.accessToken as string;
  };

  const applyAsVendor = async (token: string) => {
    const res = await server()
      .post('/vendors')
      .set('Authorization', bearer(token))
      .send({
        businessName: `Shop ${run}`,
        phone: '0712345678',
        locationId,
        latitude: -0.283,
        longitude: 36.07,
      })
      .expect(201);
    return res.body.id as number;
  };

  const approve = (id: number) =>
    prisma.vendor.update({ where: { id }, data: { status: 'APPROVED' } });

  const create = (token: string, body: object) =>
    server()
      .post('/vendor/products')
      .set('Authorization', bearer(token))
      .send(body);

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    await app.init();
    prisma = app.get(PrismaService);
    const county = await prisma.location.create({
      data: { name: `Product test county ${run}`, level: 'COUNTY' },
    });
    locationId = county.id;
    const category = await prisma.category.create({
      data: { name: `Product test greens ${run}` },
    });
    categoryId = category.id;

    buyer = await register('buyer');
    owner = await register('owner');
    other = await register('other');
    ownerVendorId = await applyAsVendor(owner);
    otherVendorId = await applyAsVendor(other);
  });

  afterAll(async () => {
    await prisma.product.deleteMany({ where: { categoryId } });
    await prisma.vendor.deleteMany({ where: { locationId } });
    await prisma.user.deleteMany({ where: { locationId } });
    await prisma.category.delete({ where: { id: categoryId } });
    await prisma.location.delete({ where: { id: locationId } });
    await app.close();
  });

  it('refuses no login, a buyer and a vendor still waiting', async () => {
    await server().post('/vendor/products').send(goods()).expect(401);
    await create(buyer, goods()).expect(403);
    await create(owner, goods()).expect(403);
    await server()
      .get('/vendor/products')
      .set('Authorization', bearer(owner))
      .expect(403);
  });

  it('lets an approved vendor create under their own shop only', async () => {
    await approve(ownerVendorId);
    await approve(otherVendorId);
    const res = await create(owner, {
      ...goods(),
      vendorId: otherVendorId,
    }).expect(201);
    expect(res.body.vendorId).toBe(ownerVendorId);
    expect(res.body.price).toBe('49.5');
    expect(res.body.unit).toBe('item');
    productId = res.body.id;
  });

  it('refuses a bad price, stock or category', async () => {
    await create(owner, { ...goods(), price: '10.999' }).expect(400);
    await create(owner, { ...goods(), price: -1 }).expect(400);
    await create(owner, { ...goods(), stock: -1 }).expect(400);
    await create(owner, { ...goods(), categoryId: 999999999 }).expect(404);
    await server()
      .patch(`/vendor/products/${productId}`)
      .set('Authorization', bearer(owner))
      .send({ name: null })
      .expect(400);
  });

  it("hides one vendor's product from another", async () => {
    await server()
      .patch(`/vendor/products/${productId}`)
      .set('Authorization', bearer(other))
      .send({ price: 1 })
      .expect(404);
    await server()
      .delete(`/vendor/products/${productId}`)
      .set('Authorization', bearer(other))
      .expect(404);
    const list = await server()
      .get('/vendor/products')
      .set('Authorization', bearer(other))
      .expect(200);
    expect(list.body.total).toBe(0);
  });

  it('lets the owner edit, then remove by hiding', async () => {
    const edited = await server()
      .patch(`/vendor/products/${productId}`)
      .set('Authorization', bearer(owner))
      .send({ price: '60', stock: 0 })
      .expect(200);
    expect(edited.body).toMatchObject({ price: '60', stock: 0 });
    await server()
      .delete(`/vendor/products/${productId}`)
      .set('Authorization', bearer(owner))
      .expect(204);
    const list = await server()
      .get('/vendor/products')
      .set('Authorization', bearer(owner))
      .expect(200);
    expect(list.body.items).toHaveLength(1);
    expect(list.body.items[0].isVisible).toBe(false);
  });
});
