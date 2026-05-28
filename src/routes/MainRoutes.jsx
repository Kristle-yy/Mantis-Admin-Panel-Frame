import { lazy } from 'react';

// project imports
import Loadable from 'components/Loadable';
import DashboardLayout from 'layout/Dashboard';
import UserList from '../pages/users/view/UserList';
import UserDetail from '../pages/users/view/UserDetail';

// render- Dashboard
const DashboardDefault = Loadable(lazy(() => import('pages/dashboard/default')));

// ==============================|| MAIN ROUTING ||============================== //

const MainRoutes = {
  path: '/',
  element: <DashboardLayout />,
  children: [
    {
      path: '/',
      element: <DashboardDefault />
    },
    {
      path: 'dashboard',
      children: [
        {
          path: 'default',
          element: <DashboardDefault />
        }
      ]
    },
    {
      path: '/users/list',
      element: <UserList />
    },

    {
      path: '/users/create',
      element: <UserCreate />
    },

    {
      path: '/users/:id',
      element: <UserDetail />
    },

      {
      path: '/users/update/:id',
      element: <UserUpdate />
    },

  ]
};

export default MainRoutes;
