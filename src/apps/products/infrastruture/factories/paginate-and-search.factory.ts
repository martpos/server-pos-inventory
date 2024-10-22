import { PaginateAndSearchService } from '../../../../libs';

export class PaginateAndSearchFactory {
  create<ModelType, ResponseType>(model: any): PaginateAndSearchService<ModelType, ResponseType> {
    return new PaginateAndSearchService(model);
  }
}
