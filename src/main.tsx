import 'config/configureMobX'
import ReactDOM from 'react-dom/client'
import { SkeletonTheme } from 'react-loading-skeleton'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { BrowserRouter } from 'react-router-dom'
import 'styles/adaptiveVars.scss'
import 'styles/index.scss'
import { routesConfig } from './config/routes/routes'

const router = createBrowserRouter(routesConfig)

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLDivElement
)

root.render(
  <BrowserRouter>
    <SkeletonTheme baseColor='#d9d9d9' highlightColor='#bababa'>
      <RouterProvider router={router} />
    </SkeletonTheme>
  </BrowserRouter>
)
