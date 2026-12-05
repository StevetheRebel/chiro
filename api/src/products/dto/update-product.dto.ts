import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { Trim } from '../../auth/dto/clean';
import { Optional, Price } from './create-product.dto';

// Every field is optional: only what is sent changes.
export class UpdateProductDto {
  @Optional()
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name?: string;

  @Optional()
  @Trim()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @Optional()
  @IsInt()
  @Min(1)
  categoryId?: number;

  @Optional()
  @Price()
  price?: string;

  // What the price buys, such as "kg" or "bundle". Left out means "item".
  @Optional()
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  unit?: string;

  @Optional()
  @IsInt()
  @Min(0)
  @Max(1_000_000)
  stock?: number;

  @Optional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  @MaxLength(2000)
  imageUrl?: string;

  @Optional()
  @IsBoolean()
  isVisible?: boolean;
}
