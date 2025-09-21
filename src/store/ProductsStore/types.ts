import { Option } from 'components/MultiDropdown'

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

export type GetProductsParams = {
  categoryValue: Option[]
  search: string
}
