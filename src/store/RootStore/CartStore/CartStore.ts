import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import { action, computed, makeObservable, observable } from 'mobx'
import rootStore from 'store/RootStore'
import { Meta } from 'utils/meta'

type CartItem = {
  id: number
  product: {
    id: number
    documentId: string
    title: string
    price: number
    description: string
    images: { id: number; url: string }[]
  }
  quantity: number
}

type PrivateFields = '_items' | '_meta' | '_totalCount' | '_totalPrice'

export default class CartStore {
  private _items: CartItem[] = []
  private _meta: Meta = Meta.initial
  private _totalCount: number = 0
  private _totalPrice: number = 0

  constructor() {
    makeObservable<CartStore, PrivateFields>(this, {
      _items: observable,
      _meta: observable,
      _totalCount: observable,
      _totalPrice: observable,

      items: computed,
      meta: computed,
      totalCount: computed,
      totalPrice: computed,

      getCartProducts: action,
      addToCart: action,
      updateCartQuantity: action,
      decreaseCartQuantity: action,
      deleteFromCart: action,
      clearCart: action,
    })
  }

  get items() {
    return this._items
  }

  get meta() {
    return this._meta
  }

  get totalCount() {
    return this._totalCount
  }

  get totalPrice() {
    return this._totalPrice
  }

  private updateTotals() {
    this._totalCount = this._items.reduce((acc, item) => acc + item.quantity, 0)
    this._totalPrice = this._items.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    )
  }

  async getCartProducts() {
    this._meta = Meta.loading
    try {
      const token = rootStore.auth.token || localStorage.getItem('_token')
      const response = await axiosInstance.get(API_ENDPOINTS.CART, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      this._items = response.data
      this.updateTotals()
      this._meta = Meta.success
    } catch (e) {
      console.error('Ошибка при загрузке корзины:', e)
      this._meta = Meta.error
    }
  }

  async addToCart(productId: number) {
    this._meta = Meta.loading
    try {
      const token = rootStore.auth.token || localStorage.getItem('_token')
      await axiosInstance.post(
        API_ENDPOINTS.CART_ADD,
        {
          product: productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      await this.getCartProducts()
    } catch (e) {
      console.error('Ошибка при добавлении товара в корзину:', e)
      this._meta = Meta.error
    }
  }

  async updateCartQuantity(productId: number, quantity: number) {
    this._meta = Meta.loading
    try {
      const token = rootStore.auth.token || localStorage.getItem('_token')

      await axiosInstance.post(
        API_ENDPOINTS.CART_ADD,
        {
          product: productId,
          quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      await this.getCartProducts()
    } catch (e) {
      console.error('Ошибка при обновлении количества товара в корзине:', e)
      this._meta = Meta.error
    }
  }

  async decreaseCartQuantity(productId: number, amount: number = 1) {
    this._meta = Meta.loading
    try {
      const token = rootStore.auth.token || localStorage.getItem('_token')

      await axiosInstance.post(
        API_ENDPOINTS.CART_REMOVE,
        {
          product: productId,
          quantity: amount,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      await this.getCartProducts()
    } catch (e) {
      console.error('Ошибка при уменьшении количества товара в корзине:', e)
      this._meta = Meta.error
    }
  }

  async deleteFromCart(productId: number) {
    this._meta = Meta.loading
    try {
      const token = rootStore.auth.token || localStorage.getItem('_token')

      const item = this._items.find((i) => i.product.id === productId)
      if (!item) return

      await axiosInstance.post(
        API_ENDPOINTS.CART_REMOVE,
        {
          product: productId,
          quantity: item.quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      await this.getCartProducts()
    } catch (e) {
      console.error('Ошибка при удалении товара из корзины:', e)
      this._meta = Meta.error
    }
  }

  clearCart() {
    this._items = []
    this._totalCount = 0
    this._totalPrice = 0
    this._meta = Meta.initial
  }
}
