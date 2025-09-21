import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import { action, computed, makeObservable, observable } from 'mobx'
import rootStore from 'store/RootStore'
import { Meta } from 'utils/meta'

type UserType = {
  id: number
  documentId: string
  username: string
  email: string
}

type LoginDto = {
  identifier: string
  password: string
}

type RegisterDto = {
  username: string
  email: string
  password: string
}

type PrivateFields = '_currentUser' | '_token' | '_meta'

export default class AuthStore {
  private _currentUser: UserType | null = null
  private _token: string | null = null
  private _meta: Meta = Meta.initial

  constructor() {
    makeObservable<AuthStore, PrivateFields>(this, {
      _currentUser: observable,
      _token: observable,
      _meta: observable,

      currentUser: computed,
      token: computed,
      meta: computed,
      isAuthenticated: computed,

      login: action,
      register: action,
      logout: action,
    })

    const savedToken = localStorage.getItem('_token')
    const savedUser = localStorage.getItem('_currentUser')

    if (savedToken && savedUser) {
      this._token = savedToken
      this._currentUser = JSON.parse(savedUser)
    }
  }

  get currentUser() {
    return this._currentUser
  }

  get token() {
    return this._token
  }

  get meta() {
    return this._meta
  }

  get isAuthenticated() {
    return !!this._token
  }

  logout() {
    this._currentUser = null
    this._token = null
    this._meta = Meta.initial
    localStorage.removeItem('_token')
    localStorage.removeItem('_currentUser')

    rootStore.cart.clearCart()
  }

  destroy(): void {
    this.logout()
  }

  async login(data: LoginDto) {
    this._meta = Meta.loading
    const response = await axiosInstance.post(API_ENDPOINTS.LOGIN, data)
    const { jwt, user } = response.data
    this._token = jwt
    this._currentUser = {
      id: user.id,
      documentId: user.documentId,
      username: user.username,
      email: user.email,
    }

    localStorage.setItem('_token', jwt)
    localStorage.setItem('_currentUser', JSON.stringify(this._currentUser))

    rootStore.cart.getCartProducts()

    this._meta = Meta.success
  }

  async register(data: RegisterDto) {
    this._meta = Meta.loading
    const response = await axiosInstance.post(API_ENDPOINTS.REGISTER, data)
    const { jwt, user } = response.data
    this._token = jwt
    this._currentUser = {
      id: user.id,
      documentId: user.documentId,
      username: user.username,
      email: user.email,
    }

    localStorage.setItem('_token', jwt)
    localStorage.setItem('_currentUser', JSON.stringify(this._currentUser))

    this._meta = Meta.success
  }
}
