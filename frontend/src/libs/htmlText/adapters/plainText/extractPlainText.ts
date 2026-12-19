import { parseHtml } from '../../core/parseHtml';

export const extractPlainText = (html: string | null): string => {
  if (!html) return '';
  return parseHtml(html).trim();
};
