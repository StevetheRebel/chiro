import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationsService {
  constructor(private readonly prisma: PrismaService) {}

  // One level of the tree: the counties, or the children of parentId.
  async list(parentId?: number) {
    if (parentId !== undefined) {
      const parent = await this.prisma.location.findUnique({
        where: { id: parentId },
      });
      if (!parent) {
        throw new NotFoundException('Location not found');
      }
    }
    return this.prisma.location.findMany({
      where: { parentId: parentId ?? null },
      orderBy: { name: 'asc' },
    });
  }
}
