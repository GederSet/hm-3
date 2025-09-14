import Button from 'components/Button'
import Card from 'components/Card'
import LoupeIcon from 'components/icons/LoupeIcon'
import Input from 'components/Input'
import MultiDropdown, { Option } from 'components/MultiDropdown'
import ProductsList from 'components/ProductsList'
import Text from 'components/Text'
import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import qs from 'qs'
import React, { useEffect } from 'react'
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
  const [products, setProducts] = React.useState<ProductType[]>([])
  const [productsCount, setProductsCount] = React.useState(0)
  const [error, setError] = React.useState(false)
  const [categories, setCategories] = React.useState<Option[]>([])
  const [categoryValue, setCategoryValue] = React.useState<Option[]>(
    Array.isArray(categories) ? categories : []
  )
  const [search, setSearch] = React.useState('')

  const getProducts = async () => {
    try {
      const filters: any = {
        ...(categoryValue.length > 0 && {
          productCategory: {
            documentId: {
              $in: categoryValue.map((c) => c.key),
            },
          },
        }),
        ...(search && {
          title: {
            $containsi: search,
          },
        }),
      }

      const query = qs.stringify(
        {
          populate: ['images', 'productCategory'],
          filters,
        },
        { encodeValuesOnly: true }
      )

      const { data } = await axiosInstance.get(
        `${API_ENDPOINTS.PRODUCTS}?${query}`
      )

      setProducts(data.data)
      setProductsCount(data.meta.pagination.total)
    } catch (err) {
      console.error('Ошибка при загрузке продуктов:', err)
      setError(true)
    }
  }

  const getCategories = async () => {
    try {
      const { data } = await axiosInstance.get(API_ENDPOINTS.CATEGORIES)

      const filteredOptions = data.data.map((option: CategoryType) => ({
        key: option.documentId,
        value: option.title,
      }))
      setCategories(filteredOptions)
    } catch (err) {
      console.error('Ошибка при загрузке категорий:', err)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setCategoryValue([])
  }

  useEffect(() => {
    getProducts()
  }, [categoryValue])

  useEffect(() => {
    getCategories()
  }, [])

  const productsCard = products.map((product) => (
    <Card
      key={product.id}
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
              value={search}
              onChange={setSearch}
              afterSlot={
                <LoupeIcon
                  className={s['products__navigate-loupe']}
                  color='secondary'
                  onClick={getProducts}
                />
              }
            />
            <Button
              className={s['products__navigate-button']}
              onClick={getProducts}
            >
              Find now
            </Button>
          </div>
          <MultiDropdown
            className={s['products__multi-dropdown']}
            options={categories}
            value={categoryValue}
            onChange={setCategoryValue}
            getTitle={(categoryValue: Option[]) =>
              categoryValue.length === 0
                ? 'Filter'
                : categoryValue.map(({ value }) => value).join(', ')
            }
          ></MultiDropdown>
          <Button
            className={s['products__navigate-clear']}
            onClick={clearFilters}
          >
            Clear Filters
          </Button>
        </div>
        <ProductsList
          title='Total products'
          products={products}
          count={productsCount}
          error={error}
        />
      </div>
    </section>
  )
}

export default Products
