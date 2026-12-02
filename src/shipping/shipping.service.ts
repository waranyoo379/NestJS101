import { BadRequestException, Injectable } from '@nestjs/common';
import {
  normalizeText,
  parseDecimal,
  roundBaht,
} from '../common/parse.util.js';

const ZONE_FEES: Record<string, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

const FIRST_KG_FEE = 50;
const EXTRA_KG_FEE = 18;

@Injectable()
export class ShippingService {
  calculate(weightInput: unknown, zoneInput: unknown) {
    const weight = parseDecimal(weightInput);
    if (weight === null || weight <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    const zone = normalizeText(zoneInput);
    if (zone === null || !Object.hasOwn(ZONE_FEES, zone)) {
      throw new BadRequestException(
        'zone ต้องเป็น bangkok, north หรือ south เท่านั้น',
      );
    }

    // กิโลกรัมแรก 50 บาท ส่วนที่เกินคิดกิโลกรัมละ 18 บาท (ปัดเศษขึ้นเป็นกิโลกรัม)
    const extraKg = weight > 1 ? Math.ceil(weight) - 1 : 0;
    const baseFee = roundBaht(FIRST_KG_FEE + extraKg * EXTRA_KG_FEE);
    const zoneFee = ZONE_FEES[zone];

    return { weight, zone, baseFee, zoneFee, total: baseFee + zoneFee };
  }
}
