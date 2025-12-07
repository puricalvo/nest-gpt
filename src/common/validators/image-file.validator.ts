import {
  FileValidator,
} from '@nestjs/common';

export class ImageFileValidator extends FileValidator {
  constructor() {
    super({});
  }

  private allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  isValid(file?: Express.Multer.File): boolean {
    if (!file) return false;
    return this.allowedTypes.includes(file.mimetype);
  }

  buildErrorMessage(file: Express.Multer.File): string {
    return `Invalid file type (${file.mimetype}). Allowed types: ${this.allowedTypes.join(', ')}`;
  }
}
