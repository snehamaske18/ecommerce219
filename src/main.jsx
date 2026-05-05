import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Product from './Product.jsx';
import Home from './Pages/Home.jsx';
import ProductDetails from './Pages/ProductDetails.jsx';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import Error from './Pages/Error.jsx';
import Form1 from './formhandling/Form1.jsx';
import Form2 from './formhandling/Form2.jsx';
import Form3 from './formhandling/Form3.jsx';
import Display from './PropsDrilling/Display.jsx';
import Component1 from './PropsDrilling/Component1.jsx';
import NameProvider from './PropsDrilling/NameContext.jsx';
import CartProvider from './Context/CartContext.jsx';
import Cart from './Pages/Cart.jsx';
import Profile from './Pages/Profile.jsx'



let router=createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
    children:[
       {
    path:"products",
    element:<Product/>
  },
  {
    index:true,
    element:<Home/>
  },
  {
    path:"details/:id",
    element:<ProductDetails/>
  },
  {
    path:"login",
    element:<Login/>
  },
  {
    path:"register",
    element:<Register/>
  },
  {
    path:"cart",
    element:<Cart/>
  },
  {
    path:"profile",
    element:<Profile/>
  }
    ]
  },
 
])
createRoot(document.getElementById('root')).render(

<CartProvider>
  <RouterProvider router={router}></RouterProvider>
</CartProvider>

// {/* <Form1/> */}

// {/* <Form2/> */}

// {/* <Form3/> */}




)
