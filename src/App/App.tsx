import Header from 'components/Header'
import { Outlet } from 'react-router'
import { useBasketStoreInit } from 'store/RootStore/hooks/useBasketStoreInit'
import { useQueryParamsStoreInit } from 'store/RootStore/hooks/useQueryParamsStoreInit'

function App() {
  useQueryParamsStoreInit()
  useBasketStoreInit()

  return (
    <div className='app'>
      <Header />
      <Outlet />
    </div>
  )
}

export default App
