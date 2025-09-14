import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import 'styles/adaptiveVars.scss'
import 'styles/index.scss'
import { routesConfig } from './config/routes/routes'

const router = createBrowserRouter(routesConfig)

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLDivElement
)

root.render(<RouterProvider router={router} />)
