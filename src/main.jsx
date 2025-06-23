//main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import BlogPage from './pages/BlogPage'
import ReviewPage from './pages/ReviewPage'
import ListPage from './pages/ListPage'
import './index.css'
import ContentPage from './pages/ContentPage.jsx'
import SearchResultsPage from './pages/SearchResultsPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient();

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
                element: <ContentPage page="blog"/>,
                //element: <SingleBlogPage />,
            },
            {
                path: '/incelemeler',
                element: <ReviewPage />,
            },
            {
                path: '/incelemeler/:slug',
                element: <ContentPage page="review"/>,
                //element: <SingleReviewPage />,
            },
            {
                path: '/listeler',
                element: <ListPage />,
            },
            {
                path: '/listeler/:slug',
                element: <ContentPage page="list"/>,
                //element: <SingleListPage />,
            },
            {
                path: '/ara',
                element: <SearchResultsPage />,
                //element: <SingleListPage />,
            },
            {
                path: '/hakkimda',
                element: <AboutPage />,
                //element: <SingleListPage />,
            },
            {
                path : '*',
                element: <Navigate to="/" />,
            }
        ],
    },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)
