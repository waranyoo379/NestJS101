import { BadRequestException, Injectable } from '@nestjs/common';
import {
  normalizeText,
  parseInteger,
  roundBaht,
} from '../common/parse.util.js';

const RATES: Record<string, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

const GRACE_DAYS = 3;
const MAX_FINE = 500;

@Injectable()
export class FineService {
  calculate(daysInput: unknown, typeInput: unknown) {
    const days = parseInteger(daysInput);
    if (days === null || days < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    const type = normalizeText(typeInput);
    if (type === null || !Object.hasOwn(RATES, type)) {
      throw new BadRequestException(
        'type ต้องเป็น general, reserve หรือ reference เท่านั้น',
      );
    }

    const chargeableDays = Math.max(0, days - GRACE_DAYS);
    const rate = RATES[type];
    const total = roundBaht(Math.min(chargeableDays * rate, MAX_FINE));

    return { days, type, chargeableDays, rate, total };
  }
}
