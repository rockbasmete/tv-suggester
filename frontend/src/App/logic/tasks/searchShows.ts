import { showsApi } from '../../../api/showsApi';
import type { SearchShowsParams } from '../../../types/show';

export const searchShows = (params: SearchShowsParams, signal?: AbortSignal) =>
  showsApi.search(params, signal);
