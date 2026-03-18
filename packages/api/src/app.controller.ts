import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as packageJson from '../package.json';

@Controller()
export class AppController {
  constructor(private configService: ConfigService) {}

  @Get()
  root(): string {
    return 'API is running';
  }

  @Get('version')
  getVersion() {
    return {
      name: packageJson.name,
      version: packageJson.version,
    };
  }
}
