import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { CleanEmail } from './clean';

export class LoginDto {
  @CleanEmail()
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
