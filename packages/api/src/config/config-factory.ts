import { ConfigService } from '@nestjs/config';
import dotenv from 'dotenv';
import path from 'path';

export function getConfigService() {
  // Load .env from the root of the monorepo
  dotenv.config({ path: path.resolve(__dirname, '../../../../.env') });
  return new ConfigService();
}
