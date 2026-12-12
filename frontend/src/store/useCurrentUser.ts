import { useSyncExternalStore } from 'react';
import {
  getCurrentUser,
  subscribeCurrentUser,
} from './currentUser';

export const useCurrentUser = () => useSyncExternalStore(
  subscribeCurrentUser,
  getCurrentUser,
  () => null,
);
