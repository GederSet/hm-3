import type { ProductType } from 'App/pages/Products'
import Button from 'components/Button'
import Card from 'components/Card'
import ErrorProduct from 'components/ErrorProduct'
import NullData from 'components/NullData'
import Text from 'components/Text'
import s from './ProductsList.module.scss'

export type ProductsListProps = {
  title: string
  count?: number
  products: ProductType[]
  error: boolean
}

const ProductsList: React.FC<ProductsListProps> = ({
  title,
  count,
  products,
  error,
}) => {
  const productsCard = products.map((product) => (
    <Card
      key={product.id}
      productId={product.documentId}
      className={s['products-list__card']}
      image={product.images[0].url}
      captionSlot={product.productCategory.title}
      title={product.title}
      subtitle={product.description}
      contentSlot={`$${product.price}`}
      actionSlot={<Button>Add to Cart</Button>}
    />
  ))

  return (
    <div className={s['products-list__wrapper']}>
      <div className={s['products-list__counts']}>
        <Text
          tag='h3'
          weight='bold'
          view='p-32'
          className={s['products-list__count-text']}
        >
          {title}
        </Text>
        <Text
          tag='p'
          weight='bold'
          view='p-20'
          color='accent'
          className={s['products-list__count']}
        >
          {count}
        </Text>
      </div>
      <div className={s['products-list__body']}>
        {error ? (
          <ErrorProduct text='Ошибка при загрузке продуктов' />
        ) : products.length === 0 ? (
          <NullData text='К сожалению, товары не найдены' />
        ) : (
          productsCard
        )}
      </div>
    </div>
  )
}

export default ProductsList
