import { Controller, Post, UseGuards, UseInterceptors, UploadedFile, Body, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { AuthedRequest } from '../auth/authed-request';
import { MediaService, uploadLimit } from './media.service';
import { UploadMediaDto } from './upload-media.dto';
import type {} from 'multer';

@Controller('media')
@UseGuards(JwtAuthGuard)
export class MediaController {
  constructor(private readonly media: MediaService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {
    limits: { fileSize: uploadLimit, files: 1, fields: 1, fieldSize: 100 },
  }))
  upload(@Req() request: AuthedRequest, @Body() dto: UploadMediaDto, @UploadedFile() file?: Express.Multer.File) {
    return this.media.upload(request.user, dto.purpose, file);
  }
}
