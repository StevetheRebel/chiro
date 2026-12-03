import { ForbiddenException } from '@nestjs/common';
import { Role } from '../generated/prisma/enums';
import { assertActive, isRoleAllowed } from './access-rules';

describe('assertActive', () => {
  it('lets an active user through', () => {
    expect(() => assertActive({ isActive: true })).not.toThrow();
  });

  it('refuses a suspended user with a 403', () => {
    expect(() => assertActive({ isActive: false })).toThrow(ForbiddenException);
  });
});

describe('isRoleAllowed', () => {
  it('allows a role on the list', () => {
    expect(isRoleAllowed(Role.VENDOR, [Role.VENDOR, Role.ADMIN])).toBe(true);
  });

  it('refuses a role that is not on the list', () => {
    expect(isRoleAllowed(Role.CONSUMER, [Role.ADMIN])).toBe(false);
  });

  it('gives ADMIN no free pass', () => {
    expect(isRoleAllowed(Role.ADMIN, [Role.VENDOR])).toBe(false);
  });
});
