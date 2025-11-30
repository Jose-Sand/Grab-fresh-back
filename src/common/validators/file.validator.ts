import { FileValidator } from '@nestjs/common';
import * as fileType from 'file-type-mime';

export interface CustomUploadTypeValidatorOptions {
  fileType: string[];
}

export class CustomUploadFileTypeValidator extends FileValidator {
  private _allowedMimeTypes: string[];

  constructor(
    protected readonly validationOptions: CustomUploadTypeValidatorOptions,
    protected readonly keys?: string[],
  ) {
    super(validationOptions);
    this._allowedMimeTypes = this.validationOptions.fileType;
  }

  public isValid(file?: any): boolean {
    if (this.keys) {
      let isValid = true;
      for (const key of this.keys) {
        const fileB = file[key][0];
        const response = fileType.parse(fileB.buffer);
        isValid = isValid && this._allowedMimeTypes.includes(response.mime);
      }
      return isValid;
    } else {
      const response = fileType.parse(file.buffer);
      return this._allowedMimeTypes.includes(response.mime);
    }
  }

  public buildErrorMessage(): string {
    return `Upload not allowed. Upload only files of type: ${this._allowedMimeTypes.join(
      ', ',
    )}`;
  }
}
