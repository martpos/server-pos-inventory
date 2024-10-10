export function addPercentage(number: number, percentage: number) {
  if (percentage === 0) {
    return number;
  }
  return number + number * (percentage / 100);
}
