interface PaginationProps {
  currentPage: number;
  pageCount: number;
  onPageChange: (page: number) => void;
}

export const usePresenter = ({ currentPage, pageCount, onPageChange }: PaginationProps) => ({
  pages: Array.from({ length: pageCount }, (_, index) => index + 1),
  currentPage,
  isVisible: pageCount > 1,
  canPrev: currentPage > 1,
  canNext: currentPage < pageCount,
  onPrev: () => onPageChange(currentPage - 1),
  onNext: () => onPageChange(currentPage + 1),
  onSelect: onPageChange,
});
