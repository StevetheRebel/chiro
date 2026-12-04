import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  ValidateIf,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { CleanEmail, Trim } from './clean';

// No "role" here on purpose: nobody chooses their own role.
export class RegisterDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  name: string;

  @CleanEmail()
  @IsEmail()
  email: string;

  // bcrypt only reads the first 72 bytes of a password.
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;

  @ValidateIf((dto: RegisterDto) => dto.locationId !== undefined)
  @IsInt()
  @Min(1)
  locationId?: number;
}
