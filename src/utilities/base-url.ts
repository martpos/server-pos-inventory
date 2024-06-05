let url = '/api/pos/v2';

export const baseURL = (path?: string | undefined) => {
  return url + (path ?? '');
};
