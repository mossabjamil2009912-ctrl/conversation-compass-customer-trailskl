export type HourPeriod = { from: number; to: number };
export type KwhUnit = "month" | "day" | "hour";

/** 24-slot boolean mask of active hours (supports overnight wrap e.g. 22 → 6). */
export function activeHoursMask(periods: HourPeriod[]): boolean[] {
  const mask = Array<boolean>(24).fill(false);
  for (const { from, to } of periods) {
    const a = Math.max(0, Math.min(23, Math.floor(from)));
    const b = Math.max(0, Math.min(24, Math.floor(to)));
    if (a === b) continue;
    if (a < b) {
      for (let h = a; h < b; h++) mask[h] = true;
    } else {
      for (let h = a; h < 24; h++) mask[h] = true;
      for (let h = 0; h < b; h++) mask[h] = true;
    }
  }
  return mask;
}

export function operatingHoursCount(periods: HourPeriod[]): number {
  return activeHoursMask(periods).filter(Boolean).length;
}

/** Night percentage (0..100) from active hours outside [sunrise, sunset). */
export function nightPctFromHours(periods: HourPeriod[], sunrise = 6, sunset = 18): number {
  const mask = activeHoursMask(periods);
  let total = 0;
  let night = 0;
  for (let h = 0; h < 24; h++) {
    if (!mask[h]) continue;
    total++;
    if (h < sunrise || h >= sunset) night++;
  }
  if (total === 0) return 50;
  return (night / total) * 100;
}

/** 24-hour load profile (kW per hour) distributing dailyKwh evenly across active hours. */
export function hourlyProfile(periods: HourPeriod[], dailyKwh: number): number[] | null {
  if (!(dailyKwh > 0)) return null;
  const mask = activeHoursMask(periods);
  const total = mask.filter(Boolean).length;
  if (total === 0) return null;
  const perHour = dailyKwh / total;
  return mask.map((on) => (on ? perHour : 0));
}

/** Converts entered kWh/kW value into daily kWh according to selected unit. */
export function dailyFromInput(unit: KwhUnit, value: number, hours: number, monthDays: number): number {
  if (!(value > 0)) return 0;
  if (unit === "day") return value;
  if (unit === "hour") return hours > 0 ? value * hours : 0;
  return value / monthDays;
}

export function formatHourAr(h: number): string {
  if (h === 24) return "12 منتصف الليل";
  if (h === 0) return "12 ص";
  if (h < 12) return `${h} ص`;
  if (h === 12) return "12 ظ";
  return `${h - 12} م`;
}