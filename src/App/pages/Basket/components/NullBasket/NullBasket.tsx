import { routes } from 'config/routes/routesMask'
import { Link } from 'react-router'
import s from './NullBasket.module.scss'

type NullBasketProps = {
  title: string
  text: string
}

const NullBasket: React.FC<NullBasketProps> = ({ title, text }) => {
  return (
    <div className={s['empty-basket']}>
      <div className={s['empty-basket__title']}>{title}</div>
      <div className={s['empty-basket__text']}>{text}</div>
      <Link className={s['empty-basket__button']} to={routes.main.mask}>
        Go to homepage
      </Link>
    </div>
  )
}

export default NullBasket
