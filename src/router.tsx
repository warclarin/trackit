import { createBrowserRouter } from 'react-router'
import NotFoundPage from '@/pages/NotFoundPage'
import ApplicationDetailPage from '@/pages/ApplicationDetailPage'
import ApplicationsListPage from '@/pages/ApplicationsListPage'
import BoardPage from '@/pages/BoardPage'
import Layout from '@/components/Layout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <ApplicationsListPage />,
      },
      {
        path: 'applications/:id',
        element: <ApplicationDetailPage />,
      },
      {
        path: 'board',
        element: <BoardPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
])

export default router
