import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PageQueryDto } from '../common/page-query.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { assertCanManageProduct } from './product-rules';

const withCategory = {
  category: { select: { id: true, name: true } },
} as const;

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateProductDto) {
    const vendor = await this.vendorFor(userId);
    assertCanManageProduct(vendor);
    await this.requireCategory(dto.categoryId);
    return this.prisma.product.create({
      data: {
        vendorId: vendor.id,
        categoryId: dto.categoryId,
        name: dto.name,
        description: dto.description,
        imageUrl: dto.imageUrl,
        price: dto.price,
        stock: dto.stock,
      },
      include: withCategory,
    });
  }

  // The vendor's own list, hidden products included.
  async mine(userId: number, { page, limit }: PageQueryDto) {
    const vendor = await this.vendorFor(userId);
    assertCanManageProduct(vendor);
    const where = { vendorId: vendor.id };
    const [items, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: withCategory,
        orderBy: { id: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);
    return { items, page, limit, total };
  }

  async update(userId: number, id: number, dto: UpdateProductDto) {
    await this.requireOwnProduct(userId, id);
    if (dto.categoryId !== undefined) {
      await this.requireCategory(dto.categoryId);
    }
    return this.prisma.product.update({
      where: { id },
      data: dto,
      include: withCategory,
    });
  }

  // Hidden, not deleted: old orders still point at this product.
  async remove(userId: number, id: number) {
    await this.requireOwnProduct(userId, id);
    await this.prisma.product.update({
      where: { id },
      data: { isVisible: false },
    });
  }

  private async vendorFor(userId: number) {
    const vendor = await this.prisma.vendor.findUnique({ where: { userId } });
    if (!vendor) {
      throw new ForbiddenException('You do not have a vendor profile');
    }
    return vendor;
  }

  private async requireOwnProduct(userId: number, id: number) {
    const vendor = await this.vendorFor(userId);
    const product = await this.prisma.product.findUnique({ where: { id } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    assertCanManageProduct(vendor, product);
  }

  private async requireCategory(id: number) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
  }
}
