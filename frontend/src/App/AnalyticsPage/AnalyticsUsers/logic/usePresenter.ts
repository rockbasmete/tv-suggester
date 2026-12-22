import type { AnalyticsUserItem } from '../../logic/utils/toAnalyticsUserItem';

interface AnalyticsUsersProps {
  anonymousUsers: AnalyticsUserItem[];
  registeredUsers: AnalyticsUserItem[];
  selectedUserId: string | null;
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
  onUserSelect: (userId: string) => void;
}

export const usePresenter = (props: AnalyticsUsersProps) => {
  const sections = [
    { id: 'anonymous', title: 'Анонимные пользователи', users: props.anonymousUsers },
    { id: 'registered', title: 'Авторизованные пользователи', users: props.registeredUsers },
  ].filter((section) => section.users.length > 0);

  return { ...props, sections, isEmpty: sections.length === 0 };
};
