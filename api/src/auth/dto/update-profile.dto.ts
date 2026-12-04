import { IsInt, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, Min } from 'class-validator';
import { Trim } from './clean';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MaxLength(90000)
  // Ownership is checked against uploaded media in the profile service.
  photoUrl?: string | null;

  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @Trim()
  @IsString()
  @MaxLength(20)
  @Matches(/^(?:[+]?[0-9 ()-]{7,19})?$/)
  phone: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  locationId?: number;
}
