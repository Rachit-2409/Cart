import { useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './UI/Layout'
import Cart from './Components/Cart/Cart'
import Dashboard from './Components/Dashboard/Dashboard'
import ProductDetail from './Components/ProductDetail/ProductDetail'
function App() {
   const [Products, setProducts] = useState([]);
  const router = createBrowserRouter([{
    path : '/',
    element : <Layout/>,
    children : [
      {
        path : "/",
        element : <Cart Products={Products} setProducts={setProducts}/>
      },
      {
        path : "Dashboard",
        element : <Dashboard Products={Products} setProducts={setProducts}/>
      },
      {
      path:'/product/:ids',
      element : <ProductDetail/>
      }
    ]
  }])

  return (
    <RouterProvider router={router}>
      <Cart/>
      <Dashboard/>
    </RouterProvider>
  )
}

export default App
