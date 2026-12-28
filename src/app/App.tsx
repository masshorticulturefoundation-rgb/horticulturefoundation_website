import { RouterProvider } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { router } from '@/app/router';

export function App() {
  return (
    <ErrorBoundary>
      <MotionProvider>
        <RouterProvider router={router} />
      </MotionProvider>
    </ErrorBoundary>
  );
}
