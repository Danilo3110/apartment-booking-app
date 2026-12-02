import { describe, expect, it } from 'vitest';
import { validateInquiry, type InquiryValues } from './inquiry';

const TODAY = '2027-06-01';

const valid: InquiryValues = {
  name: '  Petar Petrović ',
  email: ' petar@example.com ',
  phone: '',
  arrival: '2027-06-29',
  departure: '2027-07-03',
  guests: '3',
  message: '',
};

describe('validateInquiry', () => {
  it('accepts a correct inquiry and cleans it up', () => {
    const { data, errors } = validateInquiry(valid, TODAY);

    expect(errors).toBeNull();
    expect(data).toMatchObject({ name: 'Petar Petrović', email: 'petar@example.com', guests: 3 });
  });

  it('returns one error key per invalid field', () => {
    const { data, errors } = validateInquiry(
      { ...valid, name: 'A', email: 'petar@', guests: '9', arrival: '', departure: '' },
      TODAY,
    );

    expect(data).toBeNull();
    expect(errors).toEqual({
      name: 'name',
      email: 'email',
      guests: 'guests',
      arrival: 'arrival',
      departure: 'departure',
    });
  });

  it('allows arriving today, but not earlier', () => {
    const arrivingToday = { ...valid, arrival: TODAY, departure: '2027-06-03' };
    expect(validateInquiry(arrivingToday, TODAY).errors).toBeNull();

    const arrivingYesterday = { ...valid, arrival: '2027-05-31', departure: '2027-06-03' };
    expect(validateInquiry(arrivingYesterday, TODAY).errors).toEqual({ arrival: 'arrival' });
  });

  it('checks departure against arrival and the minimum stay', () => {
    const sameDay = { ...valid, departure: valid.arrival };
    expect(validateInquiry(sameDay, TODAY).errors).toEqual({ departure: 'departure' });

    const oneNight = { ...valid, departure: '2027-06-30' };
    expect(validateInquiry(oneNight, TODAY).errors).toEqual({ departure: 'minNights' });
  });

  it('reports a wrong departure even while other fields are still wrong', () => {
    const { errors } = validateInquiry({ ...valid, name: '', departure: '2027-06-28' }, TODAY);
    expect(errors).toEqual({ name: 'name', departure: 'departure' });
  });

  it('rejects impossible dates sent around the form instead of crashing', () => {
    const { errors } = validateInquiry({ ...valid, arrival: '2027-13-01' }, TODAY);
    expect(errors).toEqual({ arrival: 'arrival' });
  });

  it('rejects texts that are too long', () => {
    const { errors } = validateInquiry(
      { ...valid, phone: '1'.repeat(31), message: 'a'.repeat(1001) },
      TODAY,
    );
    expect(errors).toEqual({ phone: 'phone', message: 'message' });
  });
});
