// Runtime validation coverage for: payment booking draft integrity
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  beginPayment,
  validateCardDetails,
  validateDemoBankReference,
  validateMobilePayment,
  validatePaymentSlip,
  sanitizePaymentNote,
} from './PaymentFlow.jsx';

function createSessionStorage() {
  const values = new Map();

  return {
    setItem: vi.fn((key, value) => values.set(key, String(value))),
    getItem: vi.fn((key) => values.get(key) ?? null),
    removeItem: vi.fn((key) => values.delete(key)),
    clear: vi.fn(() => values.clear()),
  };
}

describe('beginPayment', () => {
  let sessionStorage;

  beforeEach(() => {
    sessionStorage = createSessionStorage();
    vi.stubGlobal('sessionStorage', sessionStorage);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stores the selected venue, court, schedule and court price', () => {
    const booking = beginPayment({
      venue: {
        name: 'North Court',
        loc: 'Jaffna',
        sport: 'Tennis',
        img: 'venue1',
        price: 1800,
      },
      sport: 'Tennis',
      court: 'Court 02',
      date: '2026-12-10',
      slot: '15:00',
      duration: 1,
      price: 2200,
    });

    const [, storedDraft] = sessionStorage.setItem.mock.calls[0];

    expect(booking).toMatchObject({
      venue: 'North Court',
      sport: 'Tennis',
      court: 'Court 02',
      date: '2026-12-10',
      slot: '15:00',
      price: 2200,
    });
    expect(booking.id).toMatch(/^SPX-DEMO-/);
    expect(JSON.parse(storedDraft)).toEqual(booking);
  });

  it('reuses the draft reference when the same booking is submitted again', () => {
    const details = {
      venue: { name: 'North Court', loc: 'Jaffna', sport: 'Tennis', price: 1800 },
      sport: 'Tennis',
      court: 'Court 02',
      date: '2026-12-10',
      slot: '15:00',
      price: 2200,
    };

    const first = beginPayment(details);
    const second = beginPayment(details);

    expect(second.id).toBe(first.id);
  });

  it('rejects incomplete booking details before saving a draft', () => {
    expect(() => beginPayment({
      venue: null,
      sport: 'Tennis',
      court: 'Court 02',
      date: '2026-12-10',
      slot: '15:00',
      price: 2200,
    })).toThrow('Please complete your booking details.');

    expect(sessionStorage.setItem).not.toHaveBeenCalled();
  });

  it('rejects a non-positive court price', () => {
    expect(() => beginPayment({
      venue: { name: 'North Court', price: 1800 },
      court: 'Court 02',
      date: '2026-12-10',
      slot: '15:00',
      price: 0,
    })).toThrow('Invalid court price.');

    expect(sessionStorage.setItem).not.toHaveBeenCalled();
  });
});

describe('demo payment validation', () => {
  it('accepts only the documented demo card credentials', () => {
    expect(validateCardDetails({
      cardholder: 'DEMO PLAYER',
      cardNumber: '4242 4242 4242 4242',
      expiry: '12/30',
      cvv: '123',
    })).toEqual({});

    expect(validateCardDetails({
      cardholder: 'A REAL PERSON',
      cardNumber: '4111 1111 1111 1111',
      expiry: '10/29',
      cvv: '456',
    })).toMatchObject({
      cardholder: expect.any(String),
      cardNumber: expect.any(String),
      expiry: expect.any(String),
      cvv: expect.any(String),
    });
  });

  it('accepts only the documented mobile demo numbers and wallet providers', () => {
    expect(validateMobilePayment({
      provider: 'Genie (Demo)',
      number: '770000001',
    })).toEqual({});

    expect(validateMobilePayment({
      provider: 'Unknown wallet',
      number: '771234567',
    })).toMatchObject({
      provider: expect.any(String),
      number: expect.any(String),
    });
  });

  it('accepts only a demo bank reference and supported slips up to 5 MB', () => {
    expect(validateDemoBankReference('DEMO-TRANSFER-001')).toBe(true);
    expect(validateDemoBankReference('REAL-TRANSFER-001')).toBe(false);

    expect(validatePaymentSlip({
      name: 'receipt.png',
      type: 'image/png',
      size: 5 * 1024 * 1024,
    })).toBe('');
    expect(validatePaymentSlip({
      name: 'receipt.exe',
      type: 'application/octet-stream',
      size: 128,
    })).toMatch(/JPG, PNG or PDF/);
    expect(validatePaymentSlip({
      name: 'receipt.pdf',
      type: 'application/pdf',
      size: 5 * 1024 * 1024 + 1,
    })).toMatch(/5 MB/);
  });

  it('redacts card numbers and labeled security codes from saved notes', () => {
    const note = sanitizePaymentNote(
      'Receipt 4242 4242 4242 4242, CVV: 123'
    );

    expect(note).not.toContain('4242 4242 4242 4242');
    expect(note).not.toContain('CVV: 123');
    expect(note).toContain('[redacted card number]');
    expect(note).toContain('[redacted security code]');
  });
});
