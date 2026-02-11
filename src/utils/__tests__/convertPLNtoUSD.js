import { convertPLNToUSD } from './../convertPLNToUSD';

describe('ConvertPLNtoUSD', () => {
  it('should return proper value when good input', () => {
    expect(convertPLNToUSD(1)).toBe('$0.29');
    expect(convertPLNToUSD(2)).toBe('$0.57');
    expect(convertPLNToUSD(20)).toBe('$5.71');
    expect(convertPLNToUSD(12)).toBe('$3.43');
  });
  it('should return NaN when input is text', () => {
    expect(convertPLNToUSD('abc')).toBeNaN();
    expect(convertPLNToUSD('1234')).toBeNaN();
    expect(convertPLNToUSD('sdfew')).toBeNaN();
    expect(convertPLNToUSD('@@')).toBeNaN();
    expect(convertPLNToUSD('kkkkkkk')).toBeNaN();
  });
  it('should return NaN when input is empty', () => {
    expect(convertPLNToUSD()).toBeNaN();
  });
  it('should return error when input is neither text nor number', () => {
    expect(convertPLNToUSD({7: 'b'})).toBe('Error');
    expect(convertPLNToUSD(true)).toBe('Error');
    expect(convertPLNToUSD(false)).toBe('Error');
    expect(convertPLNToUSD(NaN)).toBe('Error');
  });
  it('should return error when input value is less than 0', () => {
    expect(convertPLNToUSD(-5)).toBe('$0.00');
    expect(convertPLNToUSD(-1705)).toBe('$0.00');
    expect(convertPLNToUSD(-243783)).toBe('$0.00');
    expect(convertPLNToUSD(-1)).toBe('$0.00');
    expect(convertPLNToUSD(-100)).toBe('$0.00');
  });
});