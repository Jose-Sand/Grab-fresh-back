import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { config as ormConfig } from '../ormconfig';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommonModule } from './common/common.module';
import { LoggerMiddleware } from './common/middlewares/logger.middleware';
import { CountryModule } from './country/country.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { PacksModule } from './packs/packs.module';
import { LoggerFactory } from './LoggerFactory';
import { WinstonModule } from 'nest-winston';
import { APP_NAME } from './common/constant/base.constans';
import { PurchasesModule } from './purchases/purchases.module';
import { PaymentsModule } from './payments/payments.module';
import { LegalModule } from './legal/legal.module';
import { EmailModule } from './email/email.module';
const loggerConfig = LoggerFactory(APP_NAME);
@Module({
  imports: [
    WinstonModule.forRoot({
      ...loggerConfig,
    }),
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      ...ormConfig,
      autoLoadEntities: true,
      migrationsRun: false,
    }),
    AuthModule,
    CommonModule,
    CountryModule,
    RestaurantsModule,
    PacksModule,
    PurchasesModule,
    PaymentsModule,
    LegalModule,
    EmailModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
    consumer
      .apply((req, res, done) => {
        done();
      })
      .forRoutes('*');
  }
}
