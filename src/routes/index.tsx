import { createBrowserRouter } from 'react-router-dom'
import Login from '../pages/Login'
import Home from '../pages/Home'
import Profile from '../pages/Profile'
import Schedule from '../pages/Schedule'
import Admin from '../pages/Admin'
import { PrivateRoute } from './PrivateRoute'
import { AdminRoute } from './AdminRoute'

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },

  {
    path: '/',
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    )
  },
  {
    path: '/profile',
    element: (
      <PrivateRoute>
        <Profile />
      </PrivateRoute>
    )
  },
  {
    path: '/schedule',
    element: (
      <PrivateRoute>
        <Schedule />
      </PrivateRoute>
    )
  },
  {
    path: '/admin',
    element: (
      <AdminRoute>
        <Admin />
      </AdminRoute>
    )
  }
])
