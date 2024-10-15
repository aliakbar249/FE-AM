import moment from 'moment';

export function generateArrayOfLength(length, withoutZero = false) {
  if (withoutZero) {
    return Array.from({ length }, (_, n) => n + 1);
  }
  return Array.from({ length }, (_, n) => n);
}

export function greetUser() {
  const now = moment();
  const hour = now.hour();

  if (hour < 12) {
    return 'Good morning!';
  }
  if (hour < 18) {
    return 'Good afternoon!';
  }
  return 'Good evening!';
}
