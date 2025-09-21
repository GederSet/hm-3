import rootStore from 'store/RootStore'

export const addProductToBasket = (productId: number) => {
  if (!rootStore.auth.isAuthenticated) {
    alert('You are not logged in')
  } else {
    rootStore.cart.addToCart(productId)
  }
}
