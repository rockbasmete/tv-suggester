import { showsApi } from '../../../api/showsApi';
import { trackEvent } from '../../../logic/tasks/trackEvent';
import type { SearchShowsParams } from '../../../types/show';
import { isAbortError } from '../../../utils/isAbortError';

export const searchShows = async (params: SearchShowsParams, signal?: AbortSignal) => {
  try {
    const result = await showsApi.search(params, signal);
    void trackEvent('search_completed', {
      query: params.query,
      genre: params.genre,
      page: params.page,
      totalCount: result.pagination.totalItems,
    });
    return result;
  } catch (error) {
    if (!isAbortError(error)) {
      void trackEvent('search_failed', { query: params.query, page: params.page });
    }
    throw error;
  }
};
