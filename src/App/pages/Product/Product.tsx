import BackLink from 'components/BackLink'
import Button from 'components/Button'
import Card from 'components/Card'
import ProductSkeleton from 'components/ProductSkeleton'
import Text from 'components/Text'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import Skeleton from 'react-loading-skeleton'
import { useParams } from 'react-router'
import ProductsStore from 'store/ProductsStore'
import { Meta } from 'utils/meta'
import { useLocalStore } from 'utils/useLocalStore'
import ErrorProduct from './components/ErrorProduct'
import ErrorProducts from './components/ErrorProducts'
import NullData from './components/NullData'
import ProductInfo from './components/ProductInfo'
import ProductPageSkeleton from './components/ProductPageSkeleton'
import s from './Product.module.scss'

const Product = () => {
  const { id } = useParams()
  const productsStore = useLocalStore(() => new ProductsStore())

  useEffect(() => {
    if (id) {
      productsStore.getProductById(id)
      productsStore.getRelatedProducts()
    }
    return () => productsStore.reset()
  }, [id])

  const productsSkeletons = [...new Array(3)].map((_, id) => (
    <ProductSkeleton key={id} className={s['product__card-skeleton']} />
  ))

  const productsCard = productsStore.relatedProducts.map((product) => (
    <Card
      key={product.id}
      productNumberId={product.id}
      productId={product.documentId}
      className={s['product__card']}
      image={product.images[0].url}
      captionSlot={product.productCategory.title}
      title={product.title}
      subtitle={product.description}
      contentSlot={`$${product.price}`}
      actionSlot={<Button>Add to Cart</Button>}
    />
  ))

  return (
    <section className={s.product}>
      <div className={s.product__container}>
        {productsStore.productMeta === Meta.loading ? (
          <div className={s['product__back-link-skeleton']}>
            <Skeleton />
          </div>
        ) : (
          <BackLink className={s['product__back-link']} />
        )}

        {productsStore.productMeta === Meta.loading && <ProductPageSkeleton />}
        {productsStore.productMeta === Meta.error && (
          <ErrorProduct text={'An error occurred when loading the product'} />
        )}
        {productsStore.currentProduct && (
          <ProductInfo
            className={s.product__info}
            product={productsStore.currentProduct}
          />
        )}
        <div className={s['product__wrapper']}>
          <div className={s['product__counts']}>
            <Text
              tag='h3'
              weight='bold'
              view='p-32'
              className={s['product__count-text']}
            >
              Related Items
            </Text>
          </div>
          <div className={s['product__body']}>
            {productsStore.relatedMeta === Meta.loading && productsSkeletons}
            {productsStore.relatedMeta === Meta.error && (
              <ErrorProducts text='Error when uploading products' />
            )}
            {productsStore.relatedMeta === Meta.success &&
              (productsStore.relatedProducts.length === 0 ? (
                <NullData text='Unfortunately, the products were not found.' />
              ) : (
                productsCard
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default observer(Product)
