import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { isPrismaError } from '../common/prisma-errors';
import { PrismaService } from '../prisma/prisma.service';
import { ListUsersDto } from './users.dto';

// A list of what to send, so the password hash can't slip out.
const ADMIN_VIEW = {
  id: true,
  name: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
} as const;

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async list({ role, search, page, limit }: ListUsersDto) {
    const match = { contains: search, mode: 'insensitive' as const };
    const where = {
      role,
      ...(search && { OR: [{ name: match }, { email: match }] }),
    };
    const [items, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        select: ADMIN_VIEW,
        orderBy: { id: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.user.count({ where }),
    ]);
    return { items, page, limit, total };
  }

  // Suspend (false) or restore (true).
  async setActive(adminId: number, userId: number, isActive: boolean) {
    // Otherwise an admin could lock themselves out for good.
    if (adminId === userId && !isActive) {
      throw new BadRequestException("You can't suspend your own account");
    }
    try {
      return await this.prisma.user.update({
        where: { id: userId },
        data: { isActive },
        select: ADMIN_VIEW,
      });
    } catch (error) {
      if (isPrismaError(error, 'P2025')) {
        throw new NotFoundException('User not found');
      }
      throw error;
    }
  }
}
