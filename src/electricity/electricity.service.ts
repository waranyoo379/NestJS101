import { BadRequestException, Injectable } from '@nestjs/common';
import {
  normalizeText,
  parseInteger,
  roundBaht,
} from '../common/parse.util.js';

const SERVICE_CHARGES: Record<string, number> = {
  residential: 40,
  business: 90,
};

const TIER1_UNITS = 150;
const TIER1_RATE = 3;
const TIER2_RATE = 4;

@Injectable()
export class ElectricityService {
  calculate(unitsInput: unknown, typeInput: unknown) {
    const units = parseInteger(unitsInput);
    if (units === null || units < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = normalizeText(typeInput);
    if (type === null || !Object.hasOwn(SERVICE_CHARGES, type)) {
      throw new BadRequestException(
        'type ต้องเป็น residential หรือ business เท่านั้น',
      );
    }

    const tier1 = Math.min(units, TIER1_UNITS) * TIER1_RATE;
    const tier2 = Math.max(0, units - TIER1_UNITS) * TIER2_RATE;
    const energyCharge = roundBaht(tier1 + tier2);
    const serviceCharge = SERVICE_CHARGES[type];

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total: energyCharge + serviceCharge,
    };
  }
}
