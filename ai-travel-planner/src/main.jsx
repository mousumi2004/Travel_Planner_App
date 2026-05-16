import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider , createBrowserRouter } from 'react-router-dom'
import CreateTrip from './create-trip'
import Header from './components/ui/custom/Header'
import { Toaster } from './components/ui/sonner'
import { GoogleOAuthProvider } from '@react-oauth/google'
import Viewtrip from './view-trip/[tripId]'
import MyTrip from './my-trips'
import MyTrips from './my-trips'
import Stories from './stories'
import StoryDetail from './stories/StoryDetail'
import CreateStory from './stories/CreateStory'


const router= createBrowserRouter([
  {
    path:'/',
    element: (
      <>
        <Header />
        <App />
      </>
    )
  },
  {
    path:'/create-trip',
    element: (
      <>
        <Header />
        <CreateTrip />
      </>
    )
  },
  {
    path:'/view-trip/:tripId',
    element: (
      <>
        <Header />
        <Viewtrip />
      </>
    )
  },
  {
    path:'/my-trips',
    element: (
      <>
        <Header />
        <MyTrips />
      </>
    )
  },
  {
    path: '/travel-stories',
    element: (
      <>
        <Header />
        <Stories />
      </>
    )
  },
  {
    path: '/story/:id',
    element: (
      <>
        <Header />
        <StoryDetail />
      </>
    )
  },
  {
    path: '/create-story',
    element: (
      <>
        <Header />
        <CreateStory />
      </>
    )

  }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID}>
      <Toaster />
      <RouterProvider router={router} />
    </GoogleOAuthProvider>

  </StrictMode>,
)
