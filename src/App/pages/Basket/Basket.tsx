import s from './Basket.module.scss'

export const Basket = () => {
  return (
    <div className={s['basket']}>
      <div className={s['basket__container']}>Тут будет корзина</div>
    </div>
  )
}

export default Basket
