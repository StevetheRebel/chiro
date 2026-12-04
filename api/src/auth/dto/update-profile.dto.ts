import { IsInt, IsNotEmpty, IsOptional, IsString, Matches, MaxLength, Min } from 'class-validator';
import { Trim } from './clean';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MaxLength(90000)
  @Matches(/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/)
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
