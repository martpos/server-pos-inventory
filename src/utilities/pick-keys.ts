export function pickKeys<T extends object, K extends keyof T>(
  obj: T,
  properties?: K[],
): Pick<T, K> {
  if (properties === undefined) {
    return obj;
  }

  const result = {} as Pick<T, K>;

  properties.forEach((property) => {
    if (obj.hasOwnProperty(property)) {
      result[property] = obj[property];
    }
  });

  return result;
}
