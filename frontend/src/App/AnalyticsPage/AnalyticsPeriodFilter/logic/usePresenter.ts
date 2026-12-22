interface AnalyticsPeriodFilterProps {
  fromDate: string;
  toDate: string;
  isFiltered: boolean;
  onFromChange: (value: string) => void;
  onToChange: (value: string) => void;
  onReset: () => void;
}

export const usePresenter = (props: AnalyticsPeriodFilterProps) => props;
