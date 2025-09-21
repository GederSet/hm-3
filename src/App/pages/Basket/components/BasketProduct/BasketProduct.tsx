import Text from 'components/Text'
import BasketDeleteIcon from 'components/icons/BasketDeleteIcon'
import rootStore from 'store/RootStore'
import s from './BasketProduct.module.scss'

type BasketProductProps = {
  productId: number
  price: number
  name: string
  description: string
  count: number
  images: { id: number; url: string }[]
}

const MAX_COUNT = 50
const MIN_COUNT = 1

const BasketProduct: React.FC<BasketProductProps> = ({
  productId,
  price,
  name,
  description,
  count,
  images,
}) => {
  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete the product?'
    )
    if (!confirmed) return

    rootStore.cart.deleteFromCart(productId)
  }

  const handleDecrease = () => {
    if (count > MIN_COUNT) {
      rootStore.cart.decreaseCartQuantity(productId, 1)
    }
  }

  const handleIncrease = () => {
    console.log('count', count)
    if (count < MAX_COUNT) {
      rootStore.cart.updateCartQuantity(productId, 1)
    }
  }

  return (
    <div className={s['basket-product__product']}>
      <div className={s['basket-product__info']}>
        <div className={s['basket-product__img']}>
          <img src={images[0]?.url} alt='product' />
        </div>
        <div className={s['basket-product__shell']}>
          <p className={s['basket-product__price']}>${price}</p>
          <Text maxLines={1} className={s['basket-product__name']}>
            {name}
          </Text>
          <Text maxLines={3} className={s['basket-product__description']}>
            {description}
          </Text>
          <div className={s['basket-product__icons']}>
            <button
              onClick={handleDelete}
              className={s['basket-product__trash']}
            >
              <BasketDeleteIcon />
            </button>
          </div>
        </div>
      </div>
      <div className={s['basket-product__counter']}>
        <button
          disabled={count <= MIN_COUNT}
          onClick={handleDecrease}
          className={s['basket-product__counter-button']}
        >
          -
        </button>
        <div className={s['basket-product__count']}>{count}</div>
        <button
          disabled={count >= MAX_COUNT}
          onClick={handleIncrease}
          className={s['basket-product__counter-button']}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default BasketProduct
