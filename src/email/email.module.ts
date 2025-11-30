import { Module, Type } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailController } from './email.controller';
import { MailerModule } from '@nestjs-modules/mailer';
import { PugAdapter } from '@nestjs-modules/mailer/dist/adapters/pug.adapter';
import * as dotenv from 'dotenv';
dotenv.config();

const controllers: Type<any>[] = [];
if (process.env.NODE_ENV === 'development') {
  controllers.push(EmailController);
}

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: String(process.env.MAIL_HOST),
        port: Number(process.env.MAIL_PORT),
        secure: true,
        auth: {
          user: String(process.env.MAIL_USER),
          pass: String(process.env.MAIL_PASSWORD),
        },
      },
      template: {
        dir: process.cwd() + '/src/email/templates',
        adapter: new PugAdapter({ inlineCssEnabled: true }),
        options: {
          strict: true,
        },
      },
    }),
  ],
  controllers,
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {}
