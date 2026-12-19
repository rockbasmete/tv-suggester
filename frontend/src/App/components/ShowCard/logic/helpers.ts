import { extractPlainText } from '../../../../libs';

export const stripHtml = (html: string | null): string => extractPlainText(html);

export const getYear = (premiered: string | null): string =>
  premiered ? premiered.slice(0, 4) : '';

export const formatRating = (rating: number | null): string =>
  rating === null ? '—' : rating.toFixed(1);
