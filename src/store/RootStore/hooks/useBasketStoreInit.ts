import rootStore from 'store/RootStore'

export const useBasketStoreInit = () => {
  if (rootStore.auth.isAuthenticated) {
    rootStore.cart.getCartProducts()
  }
}
