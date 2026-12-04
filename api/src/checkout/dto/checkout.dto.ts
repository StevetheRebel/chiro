import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CheckoutDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  deliveryAddress: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  deliveryPhone: string;
}