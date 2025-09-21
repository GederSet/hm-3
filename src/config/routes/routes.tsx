import AboutUs from 'App/pages/AboutUs'
import Basket from 'App/pages/Basket'
import Categories from 'App/pages/Categories'
import Login from 'App/pages/Login'
import Product from 'App/pages/Product'
import Products from 'App/pages/Products'
import Register from 'App/pages/Register'
import { routes } from 'config/routes/routesMask'
import { Navigate, type RouteObject } from 'react-router'
import App from '../../App'

export const routesConfig: RouteObject[] = [
  {
    path: routes.main.mask,
    element: <App />,
    children: [
      {
        path: routes.products.mask,
        element: <Products />,
      },
      {
        path: routes.product.mask,
        element: <Product />,
      },
      {
        path: routes.categories.mask,
        element: <Categories />,
      },
      {
        path: routes.categories.mask,
        element: <Categories />,
      },
      {
        path: routes.aboutUs.mask,
        element: <AboutUs />,
      },
      {
        path: routes.basket.mask,
        element: <Basket />,
      },
      {
        path: routes.login.mask,
        element: <Login />,
      },
      {
        path: routes.register.mask,
        element: <Register />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to={routes.main.mask} />,
  },
]
