export type ShowCardVariant = 'classic' | 'spotlight';

export interface Show {
  id: number;
  name: string;
  genres: string[];
  imageUrl: string | null;
  rating: number | null;
  summary: string | null;
  premiered: string | null;
  language: string | null;
  url: string;
}

export interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
}

export interface ShowsSearchResult {
  shows: Show[];
  genres: string[];
  pagination: Pagination;
}

export interface SearchShowsParams {
  query: string;
  genre: string | null;
  page: number;
  pageSize?: number;
}
