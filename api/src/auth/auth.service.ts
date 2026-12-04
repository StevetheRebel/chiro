import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Prisma } from '../generated/prisma/client';
import type { Role } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { assertActive } from './access-rules';
import { LoginDto } from './dto/login.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { RegisterDto } from './dto/register.dto';
import { MediaService } from '../media/media.service';

// How much work each password hash takes. 10 is the usual choice.
const SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly media: MediaService,
  ) {}

  async register(dto: RegisterDto) {
    if (dto.locationId !== undefined) {
      const location = await this.prisma.location.findUnique({
        where: { id: dto.locationId },
      });
      if (!location) {
        throw new NotFoundException('Location not found');
      }
    }
    try {
      // No role is set, so the database default applies: CONSUMER.
      const user = await this.prisma.user.create({
        data: {
          name: dto.name,
          email: dto.email,
          password: await bcrypt.hash(dto.password, SALT_ROUNDS),
          locationId: dto.locationId,
        },
      });
      return this.session(user);
    } catch (error) {
      // P2002 = a unique value is already taken. Here that is the email.
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This email is already registered');
      }
      throw error;
    }
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    // One message for an unknown email and a wrong password, so a stranger
    // can't find out which emails have accounts.
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    // After the password check: only the owner learns about a suspension.
    assertActive(user);
    return this.session(user);
  }

  async locations() {
    const places = await this.prisma.location.findMany({
      orderBy: { name: 'asc' },
      include: { parent: { include: { parent: true } } },
    });
    return places.map((place) => ({
      id: place.id,
      name: place.name,
      path: [place.parent?.parent?.name, place.parent?.name, place.name].filter(
        (name) => name !== undefined,
      ),
    }));
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    if (dto.photoUrl) {
      const current = await this.prisma.user.findUniqueOrThrow({
        where: { id: userId },
        select: { photoUrl: true },
      });
      // Existing inline photos can remain until the shopper replaces them.
      if (current.photoUrl !== dto.photoUrl)
        await this.media.assertProfilePhoto(userId, dto.photoUrl);
    }
    if (dto.locationId !== undefined) {
      const place = await this.prisma.location.findUnique({
        where: { id: dto.locationId },
      });
      if (!place) throw new NotFoundException('Location not found');
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        name: dto.name,
        phone: dto.phone || null,
        locationId: dto.locationId,
        photoUrl: dto.photoUrl,
      },
    });
    return this.me(userId);
  }

  async me(userId: number) {
    const user = await this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      include: {
        // A neighbourhood, its town, and the town's county.
        location: { include: { parent: { include: { parent: true } } } },
        vendor: { select: { id: true, status: true } },
      },
    });
    const place = user.location;
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      photoUrl: user.photoUrl,
      role: user.role,
      location: place && {
        id: place.id,
        name: place.name,
        level: place.level,
        path: [place.parent?.parent?.name, place.parent?.name, place.name]
          // Drop the empty slots when the user picked a town or county.
          .filter((name) => name !== undefined),
      },
      vendor: user.vendor,
    };
  }

  // What register and login send back. The password hash never leaves.
  private async session(user: {
    id: number;
    name: string;
    email: string;
    role: Role;
    locationId: number | null;
  }) {
    const { id, name, email, role, locationId } = user;
    return {
      accessToken: await this.jwtService.signAsync({ sub: id }),
      user: { id, name, email, role, locationId },
    };
  }
}
