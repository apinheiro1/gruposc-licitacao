export interface ResponseHasNextType<T> {
  data: T[];
  hasNextPage: boolean;
  pageNumber: number;
  pageSize: number;
}
