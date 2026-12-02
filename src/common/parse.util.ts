/**
 * ฟังก์ชันช่วยแปลงค่าจาก Query string (เป็นข้อความเสมอ) ให้เป็นตัวเลข
 * คืนค่า null เมื่อค่าไม่ถูกต้อง (ไม่ส่งมา / ว่าง / ไม่ใช่ตัวเลข / ส่งซ้ำหลายค่า)
 */
const DECIMAL = /^[+-]?(\d+\.?\d*|\.\d+)$/;
const INTEGER = /^[+-]?\d+$/;

export function parseDecimal(raw: unknown): number | null {
  if (typeof raw !== 'string') return null;
  const text = raw.trim();
  if (!DECIMAL.test(text)) return null;
  const num = Number(text);
  return Number.isFinite(num) ? num : null;
}

export function parseInteger(raw: unknown): number | null {
  if (typeof raw !== 'string') return null;
  const text = raw.trim();
  if (!INTEGER.test(text)) return null;
  const num = Number(text);
  return Number.isSafeInteger(num) ? num : null;
}

/** ปัดเป็นจำนวนเต็มบาท โดยปัดเศษตั้งแต่ครึ่งขึ้นไปขึ้น */
export function roundBaht(amount: number): number {
  return Math.floor(amount + 0.5);
}

/** แปลงค่าข้อความเป็นตัวพิมพ์เล็กและตัดช่องว่าง (คืน null ถ้าไม่ใช่ข้อความ) */
export function normalizeText(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const text = raw.trim().toLowerCase();
  return text === '' ? null : text;
}
