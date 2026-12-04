import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../auth/dto/clean';
import { VendorStatus } from '../../generated/prisma/enums';

export class ReviewVendorDto {
  // An admin decides. Nobody can send an application back to PENDING.
  @IsIn([VendorStatus.APPROVED, VendorStatus.REJECTED])
  status: VendorStatus;

  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(500)
  reviewNote?: string;
}
