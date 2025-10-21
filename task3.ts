export type ProcessingType = string | number | boolean;

export function processValue(value: ProcessingType): ProcessingType {
  if (typeof value === 'string') {
    return value.toUpperCase();
  }
  if (typeof value === 'number') {
    return value * value;
  }
  if (typeof value === 'boolean') {
    return !value;
  }
}