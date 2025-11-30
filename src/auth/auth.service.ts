import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { FindOneOptions, FindOptionsSelect, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtPayload } from './interfaces';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role } from './entities/role.entity';
import { CommonService } from 'src/common/common.service';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateRestaurantDTO } from './dto/create-restaurant.dto';
import { Restaurant } from 'src/restaurants/entities/restaurant.entity';
import { RestaurantHeadquarter } from 'src/restaurants/entities/restaurantHeadquart.entity';
import { EmailService } from 'src/email/email.service';
import {
  ForgotPasswordEmailData,
  PasswordChangeEmailData,
  WelcomeEmailData,
} from 'src/common/types/emails.types';
import { ChangePasswordDto } from './dto/forget-password.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(Restaurant)
    private readonly restaurantRepository: Repository<Restaurant>,
    @InjectRepository(RestaurantHeadquarter)
    private readonly restaurantHeadquarterRepository: Repository<RestaurantHeadquarter>,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly commonService: CommonService,
    private readonly emailService: EmailService,
  ) {}
  async create(createAuthDto: CreateAuthDto) {
    try {
      const pass = await bcrypt.hash(
        createAuthDto.password,
        this.generateSalt(),
      );
      const user = this.userRepository.create({
        email: createAuthDto.username,
        password: pass,
        name: createAuthDto.name,
        lastName: createAuthDto.lastName,
        phone: createAuthDto.phone,
        address: createAuthDto.address,
        city: {
          id: createAuthDto.cityId,
        },
        role: {
          id: createAuthDto.roleId,
        },
      });
      await this.userRepository.save(user);
      return user;
    } catch (error) {
      this.commonService.handleError(error);
    }
  }

  async createRestaurant(createRestaurantDto: CreateRestaurantDTO) {
    try {
      //* create an user
      const user = await this.create({
        username: createRestaurantDto.username,
        password: createRestaurantDto.password,
        name: createRestaurantDto.name,
        lastName: createRestaurantDto.lastName,
        phone: createRestaurantDto.phone,
        address: createRestaurantDto.address,
        cityId: createRestaurantDto.cityId,
        roleId: createRestaurantDto.roleId,
      });
      //* create the restaurant
      const restaurant = this.restaurantRepository.create({
        name: createRestaurantDto.restaurantName,
        nit: createRestaurantDto.nit,
        foodType: {
          id: createRestaurantDto.foodTypeId,
        },
        user,
      });
      await this.restaurantRepository.save(restaurant);
      //* create the restaurant headquarter
      const restaurantHeadquarter = this.restaurantHeadquarterRepository.create(
        {
          address: createRestaurantDto.restaurantAddress,
          phone: createRestaurantDto.restaurantPhone,
          managerName: createRestaurantDto.managerName,
          restaurant,
          city: {
            id: createRestaurantDto.restaurantCityId,
          },
        },
      );
      await this.restaurantHeadquarterRepository.save(restaurantHeadquarter);
      await this.emailService.sendMail<WelcomeEmailData>({
        template: 'welcome-platform.pug',
        dataTemplate: {
          restaurantName: restaurant.name,
          userName: user.name,
          userEmail: user.email,
        },
        to: user.email,
        subject: 'Bienvenido a GrabFresh',
      });
      return {
        user,
        restaurant,
        restaurantHeadquarter,
      };
    } catch (error) {
      this.commonService.handleError(error);
    }
  }

  async findAll() {
    return await this.userRepository.find({ relations: ['role'] });
  }

  async findOne(id: string, type: 'id' | 'username' = 'id', isAuth = false) {
    let user: User;
    const paramsSelect = [
      'id',
      'email',
      'isActive',
      'password',
      'isChangePassword',
    ] as FindOptionsSelect<User>;
    if (type === 'username') {
      const where: FindOneOptions<User> = {
        where: {
          email: id,
        },
      };
      if (isAuth) {
        where.select = paramsSelect;
      }
      user = await this.userRepository.findOne(where);
    } else {
      const where: FindOneOptions<User> = {
        where: {
          id: +id,
        },
      };
      if (isAuth) {
        where.select = paramsSelect;
      }
      user = await this.userRepository.findOne(where);
    }
    if (!user && !isAuth) throw new NotFoundException('User not found');
    return user;
  }

  async signin(username: string, password: string) {
    const user = await this.findOne(username, 'username', true);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    if (!user.isActive) throw new UnauthorizedException('User is not active');
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');
    const token = this.getJwtToken({
      username: user.email,
      user_id: `${user.id}`,
      role: user.role.name,
    });
    return {
      token,
      id: user.id,
    };
  }

  async update(id: string, data: UpdateAuthDto, file: Express.Multer.File) {
    const user = await this.findOne(id);
    const newData: Partial<User> = {
      name: data.name,
      lastName: data.lastName,
      phone: data.phone,
      address: data.address,
    };
    if (file) {
      if (user.profilePath)
        await this.commonService.deleteFileOnLocalMachine(user.profilePath);
      const secureUrl = `${this.configService.get(
        'HOST_API',
      )}/auth/profile/${user.id}-${file.originalname}`;
      const path = `uploads/user/profile/${user.id}-${file.originalname}`;
      newData.urlProfile = secureUrl;
      newData.profilePath = path;
      await this.commonService.writeFileOnLocalMachine(path, file);
    }
    await this.userRepository.update(id, newData);
    return this.findOne(id);
  }

  async remove(id: string) {
    const auth = await this.findOne(id);
    await this.userRepository.delete(id);
    return auth;
  }

  async forgotPassword(email: string) {
    const user = await this.findOne(email, 'username');
    const newPassword = this.commonService.generateRandomString(12);
    const pass = await bcrypt.hash(newPassword, this.generateSalt());
    await this.userRepository.update(user.id, {
      password: pass,
      isChangePassword: true,
    });
    await this.emailService.sendMail<ForgotPasswordEmailData>({
      template: 'forget-password.pug',
      dataTemplate: {
        userName: user.name,
        newPassword,
      },
      to: user.email,
      subject: 'Recuperar contraseña',
    });
    return {
      message: 'Email sent',
    };
  }

  async changePassword(id: string, data: ChangePasswordDto) {
    const { oldPassword, password } = data;
    const user = await this.findOne(id, 'id', true);
    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match)
      throw new UnauthorizedException('La contraseña actual es incorrecta');
    const pass = await bcrypt.hash(password, this.generateSalt());
    await this.userRepository.update(id, {
      password: pass,
      isChangePassword: false,
    });
    await this.emailService.sendMail<PasswordChangeEmailData>({
      template: 'password-changed.pug',
      dataTemplate: {
        userName: user.name,
      },
      to: user.email,
      subject: 'Contraseña cambiada',
    });
    return {
      message: 'Password changed',
    };
  }

  private generateSalt(): string {
    return bcrypt.genSaltSync();
  }

  private getJwtToken(payload: JwtPayload) {
    const token = this.jwtService.sign(payload);
    return token;
  }
}
