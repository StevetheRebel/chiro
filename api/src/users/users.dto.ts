import { IsBoolean, IsEnum, IsOptional, IsString } from 'class-validator';
import { Trim } from '../auth/dto/clean';
import { PageQueryDto } from '../common/page-query.dto';
import { Role } from '../generated/prisma/enums';

export class ListUsersDto extends PageQueryDto {
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  // Part of a name or an email.
  @IsOptional()
  @Trim()
  @IsString()
  search?: string;
}

// Only isActive: an admin can't change a name, email or role here.
export class SetActiveDto {
  @IsBoolean()
  isActive: boolean;
}
