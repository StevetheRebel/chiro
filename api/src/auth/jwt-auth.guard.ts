import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// 401 when the token is missing, malformed, expired or badly signed.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
