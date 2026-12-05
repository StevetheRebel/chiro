import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  IsUrl,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import { Trim } from '../../auth/dto/clean';

// The client may send 49.5 or "49.5". Both are checked and stored as text.
export const Price = () => (target: object, key: string) => {
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'number' ? String(value) : value,
  )(target, key);
  Matches(/^\d{1,8}(\.\d{1,2})?$/, {
    message: 'price must be 0 or more, with at most 2 decimal places',
  })(target, key);
};

// Skips the checks only when the field is left out. null is still refused.
export const Optional = () => ValidateIf((_, value) => value !== undefined);

// No "vendorId": the server takes it from the login.
export class CreateProductDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @Optional()
  @Trim()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsInt()
  @Min(1)
  categoryId: number;

  @Price()
  price: string;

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

  // A link to a picture hosted elsewhere. There are no uploads.
  @Optional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  @MaxLength(2000)
  imageUrl?: string;
}
