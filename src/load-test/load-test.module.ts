import { Module } from '@nestjs/common';
import { LoadTestController } from './load-test.controller';

@Module({
  controllers: [LoadTestController],
})
export class LoadTestModule {}
