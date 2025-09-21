import AuthStore from './AuthStore'
import CartStore from './CartStore'
import QueryParamsStore from './QueryParamsStore'

export default class RootStore {
  readonly query = new QueryParamsStore()
  readonly auth = new AuthStore()
  readonly cart = new CartStore()
}
