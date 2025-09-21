import Button from 'components/Button'
import Card from 'components/Card'
import LoupeIcon from 'components/icons/LoupeIcon'
import Input from 'components/Input'
import MultiDropdown, { Option } from 'components/MultiDropdown'
import Pagination from 'components/Pagination'
import ProductSkeleton from 'components/ProductSkeleton'
import Text from 'components/Text'
import { runInAction } from 'mobx'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'
import 'react-loading-skeleton/dist/skeleton.css'
import ProductsStore from 'store/ProductsStore'
import rootStore from 'store/RootStore'
import { Meta } from 'utils/meta'
import { useLocalStore } from 'utils/useLocalStore'
import ErrorProduct from './components/ErrorProduct'
import NullData from './components/NullData'
import s from './Products.module.scss'

export type ProductType = {
  id: number
  documentId: string
  title: string
  description: string
  price: number
  images: { url: string }[]
  productCategory: { title: string }
}

export type CategoryType = {
  documentId: string
  title: string
}

const Products = () => {
  const productsStore = useLocalStore(() => new ProductsStore())
  const categories = rootStore.query.categories
  const categoryValue = rootStore.query.categoryValue

  const handleClear = () => {
    runInAction(() => {
      rootStore.query.setSearch('')
      rootStore.query.setCategory([])
      rootStore.query.setPagination()
    })
  }

  const handleSearch = (value: string) => {
    rootStore.query.setSearch(value)
  }

  const handleFindProducts = () => {
    rootStore.query.setPage(1)
    productsStore.getProducts()
  }

  useEffect(() => {
    productsStore.getProducts()
    rootStore.query.getCategories()
  }, [])

  const productsSkeletons = [...new Array(8)].map((_, id) => (
    <ProductSkeleton key={id} className={s['products__card-skeleton']} />
  ))

  const productsCard = productsStore.products.map((product) => (
    <Card
      key={product.id}
      productNumberId={product.id}
      productId={product.documentId}
      className={s.products__card}
      image={product.images[0].url}
      captionSlot={product.productCategory.title}
      title={product.title}
      subtitle={product.description}
      contentSlot={`$${product.price}`}
      actionSlot={<Button>Add to Cart</Button>}
    />
  ))

  return (
    <section className={s.products}>
      <div className={s.products__container}>
        <div className={s.products__header}>
          <div className={s.products__box}>
            <Text
              tag='h1'
              weight='bold'
              view='p-44'
              className={s.products__title}
            >
              Products
            </Text>
            <Text
              tag='h2'
              color='secondary'
              weight='medium'
              view='p-20'
              className={s.products__subtitle}
            >
              We display products based on the latest products we have, if you
              want to see our old products please enter the name of the item
            </Text>
          </div>
        </div>
        <div className={s.products__navigate}>
          <div className={s['products__navigate-rows']}>
            <Input
              placeholder='Search product'
              className={s['products__navigate-input']}
              value={(rootStore.query.getParam('search') as string) || ''}
              onChange={handleSearch}
              afterSlot={
                <LoupeIcon
                  className={s['products__navigate-loupe']}
                  color='secondary'
                  onClick={handleFindProducts}
                />
              }
            />
            <Button
              className={s['products__navigate-button']}
              onClick={handleFindProducts}
            >
              Find now
            </Button>
          </div>
          <MultiDropdown
            className={s['products__multi-dropdown']}
            options={categories}
            value={categoryValue}
            onChange={(newCategories) =>
              rootStore.query.setCategory(newCategories)
            }
            getTitle={(categoryValue: Option[]) =>
              categoryValue.length === 0
                ? 'Filter'
                : categoryValue.map(({ value }) => value).join(', ')
            }
          ></MultiDropdown>
          <Button
            className={s['products__navigate-clear']}
            onClick={handleClear}
          >
            Clear Filters
          </Button>
        </div>
        <div className={s.products__wrapper}>
          <div className={s.products__counts}>
            <Text
              tag='h3'
              weight='bold'
              view='p-32'
              className={s['products__count-text']}
            >
              Total products
            </Text>
            <Text
              tag='p'
              weight='bold'
              view='p-20'
              color='accent'
              className={s.products__count}
            >
              {productsStore.productsCount}
            </Text>
          </div>
          <div className={s.products__body}>
            {productsStore.meta === Meta.loading ? (
              productsSkeletons
            ) : productsStore.meta === Meta.error ? (
              <ErrorProduct text='Error when uploading products' />
            ) : productsStore.productsCount === 0 ? (
              <NullData text='Unfortunately, no products were found for the selected filters.' />
            ) : (
              productsCard
            )}
          </div>
        </div>
        {productsStore.productsCount !== 0 && <Pagination />}
      </div>
    </section>
  )
}

export default observer(Products)
