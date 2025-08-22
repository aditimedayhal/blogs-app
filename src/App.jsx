import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import EditBlog from './pages/EditBlog'
import PageNotFound from './pages/PageNotFound'
import Home from './pages/Home'
import Blogs from './pages/Blogs'
import AddBlog from './pages/AddBlog'

function App() {
  const router = createBrowserRouter([
    {path: "/", 
      element: <RootLayout/>,
      errorElement: <PageNotFound/>,
      children:[
        {index:true,element:<Home/>},
        {path:"blogs",element:<Blogs/>},
        {path:"blogs/add",element:<AddBlog/>},
        {path:"blogs/:id",element:<EditBlog/>}
      ]}])

  return <RouterProvider router={router} />

}

export default App
