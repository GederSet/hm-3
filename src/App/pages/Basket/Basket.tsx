import cn from 'classnames'
import Button from 'components/Button'
import { observer } from 'mobx-react-lite'
import rootStore from 'store/RootStore'
import { Meta } from 'utils/meta'
import s from './Basket.module.scss'
import BasketError from './components/BasketError'
import BasketProduct from './components/BasketProduct'
import BasketSkeletonPage from './components/BasketSkeletonPage'
import NullBasket from './components/NullBasket'

const Basket: React.FC = () => {
  if (rootStore.cart.meta === Meta.loading) {
    return <BasketSkeletonPage />
  }

  const products = [...rootStore.cart.items]
    .reverse()
    .map((item) => (
      <BasketProduct
        key={item.product.id}
        productId={item.product.id}
        name={item.product.title}
        price={item.product.price}
        count={item.quantity}
        description={item.product.description || ''}
        images={item.product.images}
      />
    ))

  const handleBuy = () => {
    alert('Пока не готово)')
  }

  return (
    <div className={s['basket']}>
      <div className={s['basket__container']}>
        {rootStore.cart.meta === Meta.error ? (
          <BasketError text='Error loading the shopping cart' />
        ) : rootStore.cart.totalCount === 0 ? (
          <NullBasket
            title='Your shopping cart is empty'
            text='Go to the main page to select the products'
          />
        ) : (
          <>
            <div className={cn(s['basket__column'], s['basket__column_1'])}>
              <h2 className={s['basket__title']}>Cart</h2>
              <div className={s['basket__body']}>{products}</div>
            </div>
            <div className={cn(s['basket__column'], s['basket__column_2'])}>
              <div className={s['basket__wrapper']}>
                <div className={s['basket__counts']}>
                  <div className={s['basket__counts-text']}>
                    Total products:
                  </div>
                  <div className={s['basket__counts-product']}>
                    {rootStore.cart.totalCount}
                  </div>
                </div>
                <div className={s['basket__finals']}>
                  <div className={s['basket__total-text']}>Total price</div>
                  <div className={s['basket__total-price']}>
                    ${rootStore.cart.totalPrice}
                  </div>
                </div>
                <Button onClick={handleBuy} className={s['basket__button']}>
                  Buy
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default observer(Basket)
