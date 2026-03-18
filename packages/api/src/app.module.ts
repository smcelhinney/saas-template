import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { CustomConfigModule } from './config/custom-config.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    CustomConfigModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
