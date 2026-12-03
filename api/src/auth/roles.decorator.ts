import { SetMetadata } from '@nestjs/common';
import { Role } from '../generated/prisma/enums';

export const ROLES_KEY = 'roles';

// Marks a route with the roles allowed on it. It only stores the list;
// RolesGuard reads it and decides.
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
