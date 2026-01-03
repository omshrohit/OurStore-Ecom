import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './Pages/Home';
import About from './Pages/About';
import Products from './Pages/Products';
import Contact from './Pages/Contact';
import PageNotFound from './Pages/PageNotFound';
import NavigationLinks from './Navigation/Navigation';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
 const routes =  createBrowserRouter([
    {
        path:'/',
        element:
                <div>
                        <NavigationLinks/>
                        <Home/>
                </div>
    },
    {
        path:'/about',
        element:
                <div>
                        <NavigationLinks/>
                        <About/>
                </div>
    },
    {
        path:'/products',
        element:
                <div>
                        <NavigationLinks/>
                        <Products/>
                </div>
    },
    {
        path:'/contact',
        element:
                <div>
                        <NavigationLinks/>
                        <Contact/>
                </div>
    },
    {
        path:"/product/:id",
        element:
                <div>
                        <NavigationLinks/>
                        <ProductDetails/>
                </div>
    },
    {
        path:'/cart',
        element:
                <div>
                        <NavigationLinks/>
                        <Cart/>
                </div>
    },
    {
        path:'*',
        element:
                <div>
                    <NavigationLinks/>
                    <PageNotFound/>
                </div>
    }
 ])

 function AllRouter(){
    return(
        <RouterProvider router={routes}/>
    )
 }

 export default AllRouter;