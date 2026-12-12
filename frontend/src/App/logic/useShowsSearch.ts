import { useCallback, useEffect, useState } from 'react';
import type { Show, ShowsSearchResult } from '../../types/show';
import { isAbortError } from '../../utils/isAbortError';
import { searchShows } from './tasks/searchShows';

const LOAD_ERROR = 'Не удалось загрузить данные. Проверьте сеть и попробуйте снова.';
const EMPTY_SHOWS: Show[] = [];
const EMPTY_GENRES: string[] = [];

interface SearchParams {
  query: string;
  genre: string | null;
  page: number;
}

interface SearchState {
  key: string;
  result: ShowsSearchResult | null;
  error: string | null;
}

export const useShowsSearch = ({ query, genre, page }: SearchParams) => {
  const [state, setState] = useState<SearchState>({ key: '', result: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const trimmedQuery = query.trim();
  const requestKey = `${trimmedQuery}#${genre ?? ''}#${page}#${attempt}`;

  const [prevKey, setPrevKey] = useState(requestKey);
  if (prevKey !== requestKey) {
    setPrevKey(requestKey);
    if (!trimmedQuery) setState({ key: requestKey, result: null, error: null });
  }

  useEffect(() => {
    if (!trimmedQuery) return;

    const controller = new AbortController();
    const params = { query: trimmedQuery, genre, page, pageSize: 3 };

    searchShows(params, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) setState({ key: requestKey, result, error: null });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted && !isAbortError(error)) {
          setState({ key: requestKey, result: null, error: LOAD_ERROR });
        }
      });

    return () => controller.abort();
  }, [trimmedQuery, genre, page, requestKey]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  const isActual = state.key === requestKey;
  const result = isActual ? state.result : null;

  return {
    shows: result?.shows ?? EMPTY_SHOWS,
    genres: state.result?.genres ?? EMPTY_GENRES,
    totalCount: result?.pagination.totalItems ?? 0,
    currentPage: result?.pagination.page ?? page,
    pageCount: result?.pagination.totalPages ?? 0,
    error: isActual ? state.error : null,
    isLoading: trimmedQuery.length > 0 && !isActual,
    retry,
  };
};
