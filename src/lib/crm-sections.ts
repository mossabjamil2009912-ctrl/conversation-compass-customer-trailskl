export type CrmSection = 'sales' | 'service' | 'user' | 'admin';
export type ServiceArea = 'support' | 'engineers' | 'customer' | 'maintenance';
export type CrmView = 'chats' | 'orders' | 'tickets' | 'catalog' | 'quote' | 'flow' | 'acts' | 'user' | 'customerSettings' | 'customers';
export const sectionLabels: Record<CrmSection, string> = { sales: 'المبيعات والتسويق', service: 'الخدمات والدعم الفني', user: 'مسار المستخدم', admin: 'مسؤول النظام' };
export function sectionViews(section: CrmSection, area?: ServiceArea): CrmView[] {
  if (section === 'user') return [];
  if (section === 'sales') return ['chats', 'orders', 'catalog', 'quote', 'customers'];
  if (section === 'admin') return ['flow', 'customerSettings'];
  if (area === 'support') return ['chats', 'tickets'];
  if (area === 'engineers') return ['acts'];
  return [];
}
export function isSupportCustomer(phone: string, tickets: { phone: string }[]): boolean {
  const key = phone.replace(/\D/g, '').slice(-9);
  return key.length === 9 && tickets.some(t => t.phone.replace(/\D/g, '').slice(-9) === key);
}
export function validSection(value: string | null): CrmSection | null {
  return value === 'sales' || value === 'service' || value === 'user' || value === 'admin' ? value : null;
}
