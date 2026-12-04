import { Prisma } from '../generated/prisma/client';

// P2002 = a unique value is already taken. P2025 = the row to change is gone.
export const isPrismaError = (error: unknown, code: 'P2002' | 'P2025') =>
  error instanceof Prisma.PrismaClientKnownRequestError && error.code === code;
