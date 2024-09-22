// Response
export interface ResponseData {
  code?: number;
  message?: string;
  is_error?: boolean;
}

export interface Pagination<T = any> {
  docs?: T[];
  current_page?: number;
  total_page?: number;
  total_items?: number;
  limit?: number;
}

export interface ResponseDataDocument<T = any> extends ResponseData {
  data?: {
    document: T;
    [key: string]: any;
  };
}

export interface ResponseDataPagination<T = any> extends ResponseData {
  data?: {
    pagination: Pagination<T>;
    [key: string]: any;
  };
}

// Options for better Response
export interface OptionsResponse<Select = string[]> {
  language?: string;
  translations?: any;
  response_format?: string;
  select?: Select[];
}

export interface OptionsPaginationResponse<Select = string[]> extends OptionsResponse<Select> {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
}

export interface OptionsDocumentResponse<Select = string[]> extends OptionsResponse<Select> {}
