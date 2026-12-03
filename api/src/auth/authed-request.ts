import { Request } from 'express';
import { Role } from '../generated/prisma/enums';

// What JwtStrategy.validate() puts on req.user.
export interface AuthedRequest extends Request {
  user: { id: number; role: Role };
}
