import { ProductType } from 'App/pages/Products'
import BackLink from 'components/BackLink'
import ProductsList from 'components/ProductsList'
import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import qs from 'qs'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import ProductInfo from './components/ProductInfo'
import s from './Product.module.scss'

const Product = () => {
  const { id } = useParams()

  const [product, setProduct] = useState<ProductType | null>(null)
  const [relatedProducts, setRelatedProducts] = useState<ProductType[]>([])
  const [error, setError] = useState(false)

  const getProduct = async () => {
    try {
      const query = qs.stringify(
        {
          populate: ['images', 'productCategory'],
        },
        { encodeValuesOnly: true }
      )

      const { data } = await axiosInstance.get(
        `${API_ENDPOINTS.PRODUCTS}/${id}?${query}`
      )

      setProduct(data.data)
    } catch (err) {
      console.error('Ошибка при загрузке товара:', err)
      setError(true)
    }
  }

  const getRelatedProducts = async () => {
    try {
      const query = qs.stringify(
        {
          populate: ['images', 'productCategory'],
          pagination: { pageSize: 50 },
        },
        { encodeValuesOnly: true }
      )

      const { data } = await axiosInstance.get(
        `${API_ENDPOINTS.PRODUCTS}?${query}`
      )

      const allProducts: ProductType[] = data.data || []
      const shuffled = [...allProducts].sort(() => 0.5 - Math.random())
      setRelatedProducts(shuffled.slice(0, 3))
    } catch (err) {
      console.error('Ошибка при загрузке Related Items:', err)
      setError(true)
    }
  }

  useEffect(() => {
    if (id) {
      getProduct()
      getRelatedProducts()
    }
  }, [id])

  return (
    <section className={s.product}>
      <div className={s.product__container}>
        <BackLink className={s['product__back-link']} />

        {product && (
          <ProductInfo className={s.product__info} product={product} />
        )}

        <ProductsList
          title='Related Items'
          products={relatedProducts}
          error={error}
        />
      </div>
    </section>
  )
}

export default Product
