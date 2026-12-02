import { Controller, Get, Query } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  getShipping(@Query('weight') weight?: unknown, @Query('zone') zone?: unknown) {
    return this.shippingService.calculate(weight, zone);
  }
}
