import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { isPrismaError } from '../common/prisma-errors';
import { Role, VendorStatus } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { ApplyVendorDto } from './dto/apply-vendor.dto';
import { ListVendorsDto } from './dto/list-vendors.dto';
import { ReviewVendorDto } from './dto/review-vendor.dto';
import { assertReviewAllowed } from './vendor-rules';

// What an admin sees: the shop, who applied and where. Never the password.
const ADMIN_VIEW = {
  user: { select: { id: true, name: true, email: true } },
  location: { select: { id: true, name: true } },
} as const;

@Injectable()
export class VendorsService {
  constructor(private readonly prisma: PrismaService) {}

  async apply(userId: number, dto: ApplyVendorDto) {
    const location = await this.prisma.location.findUnique({
      where: { id: dto.locationId },
    });
    if (!location) {
      throw new NotFoundException('Location not found');
    }
    try {
      // Both writes happen, or neither: no VENDOR without a shop.
      return await this.prisma.$transaction(async (tx) => {
        // The status is not set, so the database default applies: PENDING.
        const vendor = await tx.vendor.create({
          data: {
            userId,
            businessName: dto.businessName,
            description: dto.description,
            phone: dto.phone,
            locationId: dto.locationId,
            latitude: dto.latitude,
            longitude: dto.longitude,
          },
        });
        await tx.user.update({
          where: { id: userId },
          data: { role: Role.VENDOR },
        });
        return vendor;
      });
    } catch (error) {
      if (isPrismaError(error, 'P2002')) {
        throw new ConflictException('You already have a vendor profile');
      }
      throw error;
    }
  }

  async mine(userId: number) {
    const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
    if (!vendor) {
      throw new NotFoundException('You have no vendor profile yet');
    }
    return vendor;
  }

  async list({ status, page, limit }: ListVendorsDto) {
    const where = { status };
    const [items, total] = await Promise.all([
      this.prisma.vendor.findMany({
        where,
        include: ADMIN_VIEW,
        orderBy: { createdAt: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.vendor.count({ where }),
    ]);
    return { items, page, limit, total };
  }

  async review(id: number, { status, reviewNote }: ReviewVendorDto) {
    const vendor = await this.prisma.vendor.findUnique({ where: { id } });
    if (!vendor) {
      throw new NotFoundException('Vendor not found');
    }
    assertReviewAllowed(vendor.status, status, reviewNote);
    return this.prisma.vendor.update({
      where: { id },
      data: {
        status,
        // An approval clears the old reason for rejection.
        reviewNote: status === VendorStatus.REJECTED ? reviewNote : null,
      },
      include: ADMIN_VIEW,
    });
  }
}
