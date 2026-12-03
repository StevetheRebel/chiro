import { ForbiddenException } from '@nestjs/common';
import { Role } from '../generated/prisma/enums';

// Who may do what. Login, the token check and the role guard all ask here.

// Used at login and on every protected request.
// A suspended user (isActive is false) must get a 403.
export function assertActive(user: { isActive: boolean }): void {
  if (!user.isActive) {
    throw new ForbiddenException('Your account is suspended.');
  }
}

// Used on routes marked with @Roles(...).
// true lets the request through, false gives a 403.
export function isRoleAllowed(userRole: Role, allowedRoles: Role[]): boolean {
  return allowedRoles.includes(userRole);
}
