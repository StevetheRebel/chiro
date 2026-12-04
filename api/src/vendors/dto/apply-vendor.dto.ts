import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../auth/dto/clean';

// No "status" and no "userId": the server sets both.
export class ApplyVendorDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  businessName: string;

  // What the shop will sell.
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(500)
  description?: string;

  @Trim()
  @Matches(/^\+?\d{9,15}$/, { message: 'phone must be 9 to 15 digits' })
  phone: string;

  @IsInt()
  @Min(1)
  locationId: number;

  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;
}
