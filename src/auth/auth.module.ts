import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './strategies/jwt.strategy';
import { Role } from './entities/role.entity';
import { CommonModule } from 'src/common/common.module';
import { UserConsent } from './entities/user-consent.entity';
import { UserRestaurantHeadquarters } from './entities/userRestaurantHeadquartes.entity';
import { Restaurant } from 'src/restaurants/entities/restaurant.entity';
import { RestaurantHeadquarter } from 'src/restaurants/entities/restaurantHeadquart.entity';
import { EmailModule } from 'src/email/email.module';

@Module({
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  imports: [
    ConfigModule,
    CommonModule,
    EmailModule,
    TypeOrmModule.forFeature([
      User,
      Role,
      UserConsent,
      UserRestaurantHeadquarters,
      Restaurant,
      RestaurantHeadquarter,
    ]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          secret: config.get('JWT_SECRET'),
          signOptions: {
            expiresIn: config.get('JWT_EXPIRATION_TIME'),
          },
        };
      },
    }),
  ],
  exports: [TypeOrmModule, JwtStrategy, PassportModule, JwtModule, AuthService],
})
export class AuthModule {}
