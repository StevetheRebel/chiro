import { IsEnum } from 'class-validator';

export enum MediaPurpose {
  PROFILE = 'profile',
  PRODUCT = 'product',
  STORE = 'store',
}

export class UploadMediaDto {
  @IsEnum(MediaPurpose)
  purpose: MediaPurpose;
}
