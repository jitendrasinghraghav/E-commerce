import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetails from './pages/ProductDetails.jsx'

const routerAll = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
       {
        path:"/products",
        element:<Products/>
      },
      {
        path:"/product/:id",
        element:<ProductDetails/>
      }
    ],
  },
])
createRoot(document.getElementById('root')).render(
 <RouterProvider router = {routerAll}/>
  
);
