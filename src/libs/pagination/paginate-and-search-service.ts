import { FilterQuery, PaginateOptions } from 'mongoose';
import { OptionsPaginationResponse, ResponseDataPagination } from '../../models';
import { responseFormatter } from '../../utilities';
import { FolderModel } from '../../apps/folder/infrastructure/models/folder.schema';
import { FolderEntity } from '../../apps/folder/domain/entity';

export type SearchField<T> = {
  field: keyof T;
  operator?: string;
  value?: any;
  from?: any;
  to?: any;
};

export interface PaginateAndSearchOptions<T> {
  options: OptionsPaginationResponse;
  filters?: FilterQuery<T>;
  searchFields: SearchField<T>[];
  messages?: { notFound?: string; found?: string; error?: string };
}

export class PaginateAndSearchService<ModelType = any, ResponseType = any> {
  private model: any;

  constructor(model: any) {
    this.model = model;
  }

  private buildSearchFilters(searchFields: SearchField<ModelType>[]): FilterQuery<ModelType>[] {
    return searchFields.map(({ field, operator, value, from, to }) => {
      if (operator) {
        switch (operator) {
          case '>':
            return { [field]: { $gt: value } } as FilterQuery<ModelType>;
          case '<':
            return { [field]: { $lt: value } } as FilterQuery<ModelType>;
          case '>=':
            return { [field]: { $gte: value } } as FilterQuery<ModelType>;
          case '<=':
            return { [field]: { $lte: value } } as FilterQuery<ModelType>;
          case 'range':
            return { [field]: { $gte: from, $lte: to } } as FilterQuery<ModelType>;
          default:
            throw new Error(`Unknown operator: ${operator}`);
        }
      } else {
        return { [field]: { $regex: value, $options: 'i' } } as FilterQuery<ModelType>;
      }
    });
  }

  async paginateAndSearch({
    options,
    filters = {},
    searchFields,
    messages = {
      notFound: 'Items not found',
      found: 'Items successfully found',
      error: 'Error getting items',
    },
  }: PaginateAndSearchOptions<ModelType>): Promise<ResponseDataPagination<ResponseType>> {
    const response_type = options.response_type || 'default';
    const rf = (res: ResponseDataPagination<ResponseType>) => responseFormatter(response_type, res);
    const isSearch = Boolean(options.search);

    const queryOptions: FilterQuery<ModelType> = {
      ...filters,
      ...(isSearch && { $or: this.buildSearchFilters(searchFields) }),
    };

    const paginateOptions: PaginateOptions = {
      page: options?.page ?? 1,
      limit: options?.limit ?? 10,
      sort: options?.sort ? { [options.sort]: -1 } : { created_at: -1 },
      select: Array.isArray(options?.select) ? [...options.select, '-_id'] : ['-_id'],
    };

    try {
      const result = await this.model.paginate(queryOptions, paginateOptions);

      if (!result || result.docs.length === 0) {
        return rf({
          code: 404,
          is_error: false,
          message: messages.notFound || 'Items not found',
          data: undefined,
        });
      }

      return rf({
        code: 200,
        is_error: false,
        message: messages.found || 'Items successfully found',
        data: {
          pagination: {
            current_page: result.page,
            total_page: result.totalPages,
            total_items: result.totalDocs,
            limit: result.limit,
            docs: result.docs,
            canNextPage: result.hasNextPage,
            canPrevPage: result.hasPrevPage,
          },
        },
      });
    } catch (error: any) {
      console.log(error);
      return rf({
        code: 500,
        is_error: true,
        message: messages.error || `Error getting items: ${error.message}`,
        data: undefined,
      });
    }
  }
}
