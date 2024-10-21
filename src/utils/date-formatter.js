import moment from 'moment';

export function getPayloadDate(date) {
  const momentDate = moment(date);
  if (momentDate.isValid()) {
    return momentDate.format('YYYY-MM-DD');
  }
  return null;
}

export function getUserDate(date) {
  const momentDate = moment(date);
  if (momentDate.isValid()) {
    return momentDate.format('MMMM DD, YYYY');
  }
  return null;
}
