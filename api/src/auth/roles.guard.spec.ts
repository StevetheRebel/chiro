import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '../generated/prisma/enums';
import { RolesGuard } from './roles.guard';

// A stand-in for a request to a route marked with these roles.
function check(allowed: Role[] | undefined, userRole: Role): boolean {
  const reflector = { getAllAndOverride: () => allowed } as unknown as Reflector;
  const context = {
    getHandler: () => null,
    getClass: () => null,
    switchToHttp: () => ({
      getRequest: () => ({ user: { id: 1, role: userRole } }),
    }),
  } as unknown as ExecutionContext;
  return new RolesGuard(reflector).canActivate(context);
}

describe('RolesGuard', () => {
  it('lets any logged-in user use a route with no roles', () => {
    expect(check(undefined, Role.CONSUMER)).toBe(true);
  });

  it('lets an ADMIN use an admin route', () => {
    expect(check([Role.ADMIN], Role.ADMIN)).toBe(true);
  });

  it('refuses a CONSUMER on an admin route', () => {
    expect(check([Role.ADMIN], Role.CONSUMER)).toBe(false);
  });
});
