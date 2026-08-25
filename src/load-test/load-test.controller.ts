import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { pbkdf2Sync } from 'node:crypto';

@Controller('load-test')
export class LoadTestController {
  @Get()
  run(@Query('duration') durationQuery?: string) {
    const duration = Number(durationQuery ?? 1000);
    if (!Number.isFinite(duration) || duration < 100 || duration > 5000) {
      throw new BadRequestException(
        'duration must be between 100 and 5000 milliseconds',
      );
    }
    const startedAt = Date.now();
    while (Date.now() - startedAt < duration) {
      pbkdf2Sync('nestjs', 'kubernetes', 1000, 32, 'sha256');
    }
    return {
      message: 'Load test completed',
      duration,
      pod: process.env.HOSTNAME ?? 'unknown',
    };
  }
}
