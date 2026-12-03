import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '../generated/prisma/enums';
import { isRoleAllowed } from './access-rules';
import type { AuthedRequest } from './authed-request';
import { ROLES_KEY } from './roles.decorator';

// Use after JwtAuthGuard, which puts req.user there:
//   @UseGuards(JwtAuthGuard, RolesGuard)
//   @Roles(Role.ADMIN)
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const allowed = this.reflector.getAllAndOverride<Role[] | undefined>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );
    // No @Roles() on the route: any logged-in user may pass.
    if (!allowed) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest<AuthedRequest>();
    return isRoleAllowed(user.role, allowed);
  }
}
