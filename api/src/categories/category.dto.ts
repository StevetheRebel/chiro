import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Trim } from '../auth/dto/clean';

export class CategoryDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  name: string;
}
