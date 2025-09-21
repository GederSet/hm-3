import cn from 'classnames'
import { routes } from 'config/routes/routesMask'
import React from 'react'
import { Link } from 'react-router'
import { addProductToBasket } from 'utils/addProductToBasket'
import Text from '../Text'
import s from './Card.module.scss'

export type CardProps = {
  /** Дополнительный classname */
  className?: string
  /** URL изображения */
  image: string
  /** Слот над заголовком */
  captionSlot?: React.ReactNode
  /** Заголовок карточки */
  title: React.ReactNode
  /** Описание карточки */
  subtitle: React.ReactNode
  /** Содержимое карточки (футер/боковая часть), может быть пустым */
  contentSlot?: React.ReactNode
  /** Клик на карточку */
  onClick?: React.MouseEventHandler
  /** Слот для действия */
  actionSlot?: React.ReactNode
  productId: string
  productNumberId: number
}

const Card: React.FC<CardProps> = ({
  className,
  productId,
  productNumberId,
  image,
  captionSlot,
  title,
  subtitle,
  contentSlot,
  onClick,
  actionSlot,
}) => {
  const handleAddProductToBasket = () => {
    addProductToBasket(productNumberId)
  }

  return (
    <div onClick={onClick} className={cn(s.card, className)}>
      <Link to={routes.product.create(productId)} className={s.card__img}>
        <img src={image} alt='product' />
      </Link>
      <div className={s.card__body}>
        <div className={s.card__wrapper}>
          {captionSlot && (
            <div className={s.card__text}>
              <Text tag='h3' color='secondary' weight='medium' view='p-14'>
                {captionSlot}
              </Text>
            </div>
          )}
          <div className={s.card__title}>
            <Text maxLines={2} tag='h2' weight='medium' view='p-20'>
              {title}
            </Text>
          </div>
          <div className={s.card__subtitle}>
            <Text maxLines={3} color='secondary'>
              {subtitle}
            </Text>
          </div>
        </div>
        <div className={s.card__rows}>
          {contentSlot && (
            <div className={s.card__price}>
              <Text tag='p' weight='bold' view='p-18'>
                {contentSlot}
              </Text>
            </div>
          )}
          {actionSlot && (
            <div onClick={handleAddProductToBasket} className={s.card__button}>
              {actionSlot}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Card
