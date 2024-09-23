import { ResponseData, ResponseType } from '../models';

export function responseFormatter(type: ResponseType, res: ResponseData) {
  const formatters: Record<ResponseType, object> = {
    default: res,
    normal: {
      data: res.data,
      code: res.code,
      is_error: res.is_error,
    },
    messagedata: {
      code: res.code,
      data: res.data,
      message: res.message,
    },
    message: {
      code: res.code,
      message: res.message,
    },
    data: {
      code: res.code,
      data: res.data,
    },
    code: {
      code: res.code,
    },
  };

  return formatters[type] || res;
}
