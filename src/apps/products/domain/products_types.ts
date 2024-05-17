export interface Picture {
  public_id: string | null;
  url: string | null;
}

export interface IDAssignment {
  inventory_id: string;
  folder_id: string;
  create_by: string;
}

export interface PaginationData {
  docs?: any;
  totalDocs?: number;
  limit?: number;
  totalPages?: number;
  page?: number;
  pagingCounter?: number;
  hasPrevPage?: boolean;
  hasNextPage?: boolean;
  prevPage?: any;
  nextPage?: any;
}

export interface StatusMessage {
  code: number;
  message: string;
}
