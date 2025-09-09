import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import SignUpPage from './pages/Auth/SignUpPage'
import LoginPage from './pages/Auth/LoginPage'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import Contact from './pages/Contact'
export default function App() {
  const router=createBrowserRouter([
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/about',
      element: <About />,
    },
    {
      path: '/services',
      element: <Services />,
    },
    {
      path: '/contact',
      element: <Contact />,
    },

    {
      path: '/signup',
      element: <SignUpPage />,
    },
    {
      path: '/login',
      element: <LoginPage />,
    },
    {
      path: '/dashboard',
      element: <Dashboard />,
    }
  ])
  return (
    <div>
      <RouterProvider router={router} />  
    </div>
  )
}
