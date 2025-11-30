import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Req,
  Put,
  UploadedFile,
  ParseFilePipeBuilder,
  HttpStatus,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { SignInDto } from './dto/signin.dto';
import { Auth } from './decorators';
import { ValidRoles } from 'src/common/constant/validRoles';
import { CompleteRequest } from './interfaces/complete-user.interface';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateRestaurantDTO } from './dto/create-restaurant.dto';
import { CustomUploadFileTypeValidator } from 'src/common/validators/file.validator';
import { FileInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';
import { CommonService } from 'src/common/common.service';
import { join } from 'path';
import {
  ChangePasswordDto,
  ForgetPasswordDto,
} from './dto/forget-password.dto';
const MAX_VALUE_MEGAS = 50;
const MAX_PROFILE_PICTURE_SIZE_IN_BYTES = MAX_VALUE_MEGAS * 1024 * 1024;
const VALID_UPLOADS_MIME_TYPES = ['image/jpeg', 'image/png', 'image/gif'];

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly commonService: CommonService,
  ) {}

  @Post()
  @Auth(ValidRoles.admin, ValidRoles.superAdmin)
  create(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.create(createAuthDto);
  }

  @Post('restaurant-signup')
  createRestaurant(@Body() createRestaurantDto: CreateRestaurantDTO) {
    return this.authService.createRestaurant(createRestaurantDto);
  }

  @Post('login')
  signin(@Body() data: SignInDto) {
    return this.authService.signin(data.username, data.password);
  }

  @Post('forget-password')
  forgotPassword(@Body() data: ForgetPasswordDto) {
    return this.authService.forgotPassword(data.email);
  }

  @Post('change-password/:id')
  @Auth()
  changePassword(@Param('id') id: string, @Body() data: ChangePasswordDto) {
    return this.authService.changePassword(id, data);
  }

  @Get()
  @Auth(ValidRoles.admin, ValidRoles.superAdmin)
  findAll() {
    return this.authService.findAll();
  }

  @Get('auth-me')
  @Auth()
  authMe(@Req() request: CompleteRequest) {
    return request.user;
  }

  @Get(':id')
  @Auth(ValidRoles.admin, ValidRoles.superAdmin)
  findOne(@Param('id') id: string) {
    return this.authService.findOne(id);
  }

  @Put('restaurantUser/:id')
  @UseInterceptors(FileInterceptor('urlProfile'))
  @Auth(ValidRoles.admin, ValidRoles.restaurant)
  udateUser(
    @Param('id') id: string,
    @Body() data: UpdateAuthDto,
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addValidator(
          new CustomUploadFileTypeValidator({
            fileType: VALID_UPLOADS_MIME_TYPES,
          }),
        )
        .addMaxSizeValidator({ maxSize: MAX_PROFILE_PICTURE_SIZE_IN_BYTES })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
          fileIsRequired: false,
        }),
    )
    file,
  ) {
    return this.authService.update(id, data, file);
  }

  @Delete(':id')
  @Auth(ValidRoles.admin, ValidRoles.superAdmin)
  remove(@Param('id') id: string) {
    return this.authService.remove(id);
  }

  @Get('profile/:fileName')
  getProfilePicture(@Param('fileName') fileName: string, @Res() res: Response) {
    const file = this.commonService.getFile(
      fileName,
      join(__dirname, '../../../uploads/user/profile', fileName),
    );
    res.sendFile(file);
  }
}
