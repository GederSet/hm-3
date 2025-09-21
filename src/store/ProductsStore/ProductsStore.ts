import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import {
  action,
  computed,
  IReactionDisposer,
  makeObservable,
  observable,
  reaction,
} from 'mobx'
import qs from 'qs'
import rootStore from 'store/RootStore'
import { Meta } from 'utils/meta'
import { ProductType } from './types'

type PrivateFields =
  | '_products'
  | '_productsCount'
  | '_meta'
  | '_currentProduct'
  | '_relatedProducts'
  | '_productMeta'
  | '_relatedMeta'

export default class ProductsStore {
  private _products: ProductType[] = []
  private _productsCount: number = 0
  private _meta: Meta = Meta.initial

  private _currentProduct: ProductType | null = null
  private _relatedProducts: ProductType[] = []
  private _productMeta: Meta = Meta.initial
  private _relatedMeta: Meta = Meta.initial

  constructor() {
    makeObservable<ProductsStore, PrivateFields>(this, {
      _products: observable,
      _productsCount: observable,
      _meta: observable,
      _currentProduct: observable,
      _relatedProducts: observable,
      _productMeta: observable,
      _relatedMeta: observable,

      products: computed,
      productsCount: computed,
      meta: computed,
      currentProduct: computed,
      relatedProducts: computed,
      productMeta: computed,
      relatedMeta: computed,

      getProducts: action,
      reset: action,
      getProductById: action,
      getRelatedProducts: action,
    })
  }

  get products() {
    return this._products
  }

  get productsCount() {
    return this._productsCount
  }

  get meta() {
    return this._meta
  }

  get currentProduct() {
    return this._currentProduct
  }

  get relatedProducts() {
    return this._relatedProducts
  }

  get productMeta() {
    return this._productMeta
  }

  get relatedMeta() {
    return this._relatedMeta
  }

  async getProducts() {
    this._meta = Meta.loading
    this._products = []

    try {
      const search = rootStore.query.getParam('search')
      const categories = rootStore.query.getParam('categories') as
        | { key: string }[]
        | undefined

      const pagination = {
        page: rootStore.query.currentPage,
        pageSize: rootStore.query.pageSize,
      }

      const filters: any = {
        ...(categories &&
          categories.length > 0 && {
            productCategory: {
              documentId: {
                $in: categories.map((c) => c.key),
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
          pagination,
        },
        { encodeValuesOnly: true }
      )

      const { data } = await axiosInstance.get(
        `${API_ENDPOINTS.PRODUCTS}?${query}`
      )

      this._meta = Meta.success
      this._products = data.data
      this._productsCount = data.meta.pagination.total

      const { page, pageCount, pageSize } = data.meta.pagination
      rootStore.query.setPagination({ page, pageCount, pageSize })
    } catch (error: any) {
      this._meta = Meta.error
    }
  }

  async getProductById(id: string) {
    this._productMeta = Meta.loading
    this._currentProduct = null

    try {
      const query = qs.stringify(
        { populate: ['images', 'productCategory'] },
        { encodeValuesOnly: true }
      )

      const { data } = await axiosInstance.get(
        `${API_ENDPOINTS.PRODUCTS}/${id}?${query}`
      )

      this._currentProduct = data.data
      this._productMeta = Meta.success
    } catch (error: any) {
      console.error('Ошибка при загрузке товара', error)
      this._productMeta = Meta.error
    }
  }

  async getRelatedProducts(limit = 3) {
    this._relatedMeta = Meta.loading
    this._relatedProducts = []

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

      this._relatedProducts = shuffled.slice(0, limit)
      this._relatedMeta = Meta.success
    } catch (error: any) {
      console.error('Ошибка при загрузке Related Items', error)
      this._relatedMeta = Meta.error
    }
  }

  reset(): void {
    this._products = []
    this._productsCount = 0
    this._meta = Meta.initial

    this._currentProduct = null
    this._relatedProducts = []
    this._productMeta = Meta.initial
    this._relatedMeta = Meta.initial
  }

  destroy(): void {
    this.reset()
    this._qpCategory()
    this._qpPagination()
  }

  private readonly _qpCategory: IReactionDisposer = reaction(
    () => rootStore.query.getParam('categories'),
    () => {
      rootStore.query.setPage(1)
      this.getProducts()
    }
  )

  private readonly _qpPagination: IReactionDisposer = reaction(
    () => rootStore.query.currentPage,
    () => {
      this.getProducts()
    }
  )
}
