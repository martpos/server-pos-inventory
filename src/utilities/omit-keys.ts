export const omitKeys = <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
  return Object.keys(obj).reduce(
    (result, key) => {
      if (!keys.includes(key as K)) {
        (result as T)[key as K] = obj[key as K];
      }
      return result;
    },
    {} as Omit<T, K>,
  );
};
