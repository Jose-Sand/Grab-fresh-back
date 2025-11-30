import { BadRequestException, Injectable } from '@nestjs/common';
import { join } from 'path';
import { mkdirSync, existsSync, createWriteStream, unlink } from 'fs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class CommonService {
  constructor(private readonly configService: ConfigService) {}
  handleError(error: any) {
    console.log(error.detail);
    if (error.detail) {
      throw new BadRequestException(error.detail);
    }
    throw new BadRequestException('Error');
  }

  getFile(
    fileName = '',
    path = join(__dirname, '../../../uploads/audios', fileName),
  ) {
    if (!existsSync(path))
      throw new BadRequestException(`No file : ${fileName} was founded`);

    return path;
  }

  writeFileOnLocalMachine(path: string, file: Express.Multer.File) {
    return new Promise((resolve, reject) => {
      const folder = path.split('/').slice(0, -1).join('/');
      this.createFolderIfNotExists(folder);
      const write = createWriteStream(path, { flags: 'w' });
      write.write(file.buffer);
      write.on('error', function (err) {
        reject(err);
      });
      write.on('ready', function () {
        resolve(true);
      });
    });
  }

  deleteFileOnLocalMachine(path: string) {
    return new Promise((resolve, reject) => {
      unlink(path, (err) => {
        if (err) return reject(err);
        resolve(true);
      });
    });
  }

  private createFolderIfNotExists(path: string) {
    if (!existsSync(path)) {
      mkdirSync(path, { recursive: true });
    }
  }

  async saveFile(
    file: Express.Multer.File,
    object: { id: number },
    urlPath: string = 'uploads',
    pathToRemove?: string,
  ) {
    if (pathToRemove) await this.deleteFileOnLocalMachine(pathToRemove);
    const secureUrl = `${this.configService.get(
      'HOST_API',
    )}/${urlPath}/file/${object.id}-${file.originalname}`;
    const path = `uploads/${urlPath}/${object.id}-${file.originalname}`;
    await this.writeFileOnLocalMachine(path, file);
    return {
      secureUrl,
      path,
    };
  }

  generateRandomString(length: number) {
    let result = '';
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789*@!';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }
}
