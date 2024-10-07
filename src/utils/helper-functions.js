export function generateArrayOfLength(length, withoutZero = false) {
  if (withoutZero) {
    return Array.from({ length }, (_, n) => n + 1);
  }
  return Array.from({ length }, (_, n) => n);
}
