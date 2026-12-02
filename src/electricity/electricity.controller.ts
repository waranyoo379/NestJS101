import { Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  getElectricity(
    @Query('units') units?: unknown,
    @Query('type') type?: unknown,
  ) {
    return this.electricityService.calculate(units, type);
  }
}
