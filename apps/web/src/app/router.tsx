import type { RouteObject } from 'react-router-dom';
import { Layout } from './Layout';
import { ErrorBoundary } from './ErrorBoundary';
import { HomePage } from '../pages/home/HomePage';
import { DisciplinesPage } from '../pages/disciplines/DisciplinesPage';
import { DisciplinePage } from '../pages/disciplines/DisciplinePage';
import { LessonPage } from '../pages/lesson/LessonPage';
import { AssessmentPage } from '../features/assessment/AssessmentPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'disciplines', element: <DisciplinesPage /> },
      { path: 'disciplines/:disciplineId', element: <DisciplinePage /> },
      { path: 'disciplines/:disciplineId/lessons/:lessonId', element: <LessonPage /> },
      { path: 'disciplines/:disciplineId/lessons/:lessonId/assessment', element: <AssessmentPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
