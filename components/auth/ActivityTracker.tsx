import useActivityStore from '@/lib/activityStore';
import { useAuthStore } from '@/lib/authStore';
import { router } from 'expo-router';
import { memo, useCallback, useEffect, useRef } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface ActivityTrackerProps {
  children: React.ReactNode;
}

// const INACTIVITY_TIMEOUT = 1000 * 60 * 10;
const INACTIVITY_TIMEOUT = 1000 * 60 * 1000;

const ActivityTracker: React.FC<ActivityTrackerProps> = ({ children }) => {
  const { isActive, setIsUserActive } = useActivityStore();
  const { logout, isAuthenticated } = useAuthStore();
  const timer = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = useCallback(() => {
    if (!isAuthenticated) return;

    setIsUserActive(true);
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => {
      setIsUserActive(false);

      console.log('Session timed out');
      logout();
      router.replace('/sign-in');
    }, INACTIVITY_TIMEOUT);
  }, [setIsUserActive, isAuthenticated, logout]);

  useEffect(() => {
    timer.current = setTimeout(() => {
      setIsUserActive(false);
    }, INACTIVITY_TIMEOUT);

    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, [isActive, setIsUserActive]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }} onTouchStart={resetTimer}>
      {children}
    </GestureHandlerRootView>
  );
};

export default memo(ActivityTracker);
