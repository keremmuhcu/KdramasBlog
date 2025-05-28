import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import ReviewPage from './pages/ReviewPage'
import ListPage from './pages/ListPage'
import SingleBlogPage from './pages/SingleBlogPage'
import SingleReviewPage from './pages/SingleReviewPage'
import SingleListPage from './pages/SingleListPage'
import './index.css'
import App from './App.jsx'

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            {
                path: '/',
                element: <HomePage />,
            },
            {
                path: '/blog',
                element: <BlogPage />,
            },
            {
                path: '/blog/:slug',
                element: <SingleBlogPage />,
            },
            {
                path: '/review',
                element: <ReviewPage />,
            },
            {
                path: '/review/:slug',
                element: <SingleReviewPage />,
            },
            {
                path: '/list',
                element: <ListPage />,
            },
            {
                path: '/list/:slug',
                element: <SingleListPage />,
            },
        ],
    },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
