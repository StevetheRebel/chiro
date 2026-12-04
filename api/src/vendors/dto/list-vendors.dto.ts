import { IsEnum, IsOptional } from 'class-validator';
import { PageQueryDto } from '../../common/page-query.dto';
import { VendorStatus } from '../../generated/prisma/enums';

export class ListVendorsDto extends PageQueryDto {
  // The admin screen opens on the applications waiting for a decision.
  @IsOptional()
  @IsEnum(VendorStatus)
  status: VendorStatus = VendorStatus.PENDING;
}
