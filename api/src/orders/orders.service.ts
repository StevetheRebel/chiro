import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { OrderStatus, Role } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';

// What every order response contains: pickup (vendor), drop-off (buyer), rider, items.
const orderInclude = {
  vendor: {
    select: {
      id: true,
      businessName: true,
      phone: true,
      latitude: true,
      longitude: true,
      location: { select: { name: true } },
    },
  },
  rider: { select: { id: true, name: true } },
  checkout: {
    select: {
      id: true,
      deliveryAddress: true,
      deliveryPhone: true,
      user: { select: { id: true, name: true } },
    },
  },
  items: true,
} satisfies Prisma.OrderInclude;

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  // ---------- admin ----------

  adminList(status?: string, unassigned?: string) {
    if (status && !(status in OrderStatus)) {
      throw new BadRequestException(
        `status must be one of: ${Object.values(OrderStatus).join(', ')}`,
      );
    }
    return this.prisma.order.findMany({
      where: {
        ...(status ? { status: status as OrderStatus } : {}),
        ...(unassigned === 'true' ? { riderId: null } : {}),
      },
      include: orderInclude,
      orderBy: { id: 'desc' },
    });
  }

  async adminOne(id: number) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: orderInclude,
    });
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  listRiders() {
    return this.prisma.user.findMany({
      where: { role: Role.RIDER, isActive: true },
      select: { id: true, name: true, email: true },
      orderBy: { id: 'asc' },
    });
  }

  async assignRider(orderId: number, riderId: number) {
    const order = await this.adminOne(orderId);
    if (
      order.status === OrderStatus.DELIVERED ||
      order.status === OrderStatus.CANCELLED
    ) {
      throw new ConflictException(`This order is already ${order.status}`);
    }
    const rider = await this.prisma.user.findFirst({
      where: { id: riderId, role: Role.RIDER, isActive: true },
    });
    if (!rider) {
      throw new BadRequestException('That user is not an active rider');
    }
    return this.prisma.order.update({
      where: { id: orderId },
      data: { riderId },
      include: orderInclude,
    });
  }

  // ---------- vendor ----------

  async vendorList(userId: number) {
    const vendor = await this.vendorFor(userId);
    return this.prisma.order.findMany({
      where: { vendorId: vendor.id },
      include: orderInclude,
      orderBy: { id: 'desc' },
    });
  }

  async markReady(userId: number, orderId: number) {
    const vendor = await this.vendorFor(userId);
    return this.move(
      { id: orderId, vendorId: vendor.id },
      OrderStatus.PENDING,
      OrderStatus.READY,
    );
  }

  // ---------- rider ----------

  riderList(userId: number) {
    return this.prisma.order.findMany({
      where: { riderId: userId, status: { not: OrderStatus.CANCELLED } },
      include: orderInclude,
      orderBy: { id: 'desc' },
    });
  }

  async riderOne(userId: number, id: number) {
    const order = await this.prisma.order.findFirst({
      where: { id, riderId: userId },
      include: orderInclude,
    });
    if (!order) {
      throw new NotFoundException('Delivery not found');
    }
    return order;
  }

  pickUp(userId: number, id: number) {
    return this.move(
      { id, riderId: userId },
      OrderStatus.READY,
      OrderStatus.PICKED_UP,
    );
  }

  deliver(userId: number, id: number) {
    return this.move(
      { id, riderId: userId },
      OrderStatus.PICKED_UP,
      OrderStatus.DELIVERED,
      { deliveredAt: new Date() },
    );
  }

  // ---------- helpers ----------

  private async vendorFor(userId: number) {
    const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
    if (!vendor) {
      throw new ForbiddenException('You do not have a vendor profile');
    }
    return vendor;
  }

  // Moves an order from one status to the next. "where" holds who is allowed
  // to touch it (the vendor or the rider). The status is checked inside the
  // same update, so a status can't be skipped, even by two quick requests.
  private async move(
    where: Prisma.OrderWhereInput,
    from: OrderStatus,
    to: OrderStatus,
    extra: Prisma.OrderUpdateManyMutationInput = {},
  ) {
    const changed = await this.prisma.order.updateMany({
      where: { ...where, status: from },
      data: { status: to, ...extra },
    });
    if (changed.count === 0) {
      const order = await this.prisma.order.findFirst({ where });
      if (!order) {
        throw new NotFoundException('Order not found');
      }
      throw new ConflictException(
        `This order is ${order.status}. It must be ${from} for this step.`,
      );
    }
    return this.prisma.order.findFirst({ where, include: orderInclude });
  }
}