import { Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  getFine(@Query('days') days?: unknown, @Query('type') type?: unknown) {
    return this.fineService.calculate(days, type);
  }
}
