import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getConfigService } from './config-factory';

@Module({
  providers: [
    {
      provide: ConfigService,
      useFactory: getConfigService,
    },
  ],
  exports: [ConfigService],
})
export class CustomConfigModule {}
