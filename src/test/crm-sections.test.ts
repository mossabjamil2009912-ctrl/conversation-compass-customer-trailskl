import { describe, expect, it } from 'vitest';
import { sectionViews, sectionLabels, validSection, isSupportCustomer } from '@/lib/crm-sections';
describe('CRM section navigation', () => {
  it('sales has conversations, orders, catalog, quote creation and customer service quotes', () => {
    expect(sectionViews('sales')).toEqual(['chats', 'orders', 'catalog', 'quote', 'customers']);
  });
  it('user path is a first-screen entry above system administrator', () => {
    expect(validSection('user')).toBe('user');
    expect(sectionLabels.user).toBe('مسار المستخدم');
    expect(sectionViews('user')).toEqual([]);
  });
  it('support has only support conversations and tickets', () => {
    expect(sectionViews('service', 'support')).toEqual(['chats', 'tickets']);
  });
  it('engineers has only the ACTES platform', () => {
    expect(sectionViews('service', 'engineers')).toEqual(['acts']);
  });
  it('maintenance has no CRM lists yet', () => {
    expect(sectionViews('service', 'maintenance')).toEqual([]);
  });
  it('administrator has flow and customer settings', () => {
    expect(sectionViews('admin')).toEqual(['flow', 'customerSettings']);
  });
  it('matches support customer numbers across local and international formats', () => {
    expect(isSupportCustomer('+967773903901', [{ phone: '0773903901' }])).toBe(true);
    expect(isSupportCustomer('771111111', [{ phone: '773903901' }])).toBe(false);
  });
});
