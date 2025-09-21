import qs from 'qs'
import { useLocation, useNavigate } from 'react-router-dom'
import rootStore from 'store/RootStore'

export const useQueryParamsStoreInit = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const parsed = qs.parse(location.search, { ignoreQueryPrefix: true })

  const search = (parsed.search as string) || ''
  rootStore.query.setSearch(search)

  const categories = parsed.categories
    ? Array.isArray(parsed.categories)
      ? (parsed.categories as any)
      : [parsed.categories]
    : []
  rootStore.query.setCategory(categories)

  const paginationRaw = parsed.pagination as qs.ParsedQs | undefined
  const pagination =
    paginationRaw && typeof paginationRaw === 'object'
      ? {
          page: 'page' in paginationRaw ? Number(paginationRaw.page) : 1,
          pageCount:
            'pageCount' in paginationRaw ? Number(paginationRaw.pageCount) : 0,
          pageSize:
            'pageSize' in paginationRaw ? Number(paginationRaw.pageSize) : 25,
        }
      : undefined
  rootStore.query.setPagination(pagination)

  const query = qs.stringify(rootStore.query.params, { encodeValuesOnly: true })
  const newUrl = `${location.pathname}?${query}`

  if (newUrl !== window.location.pathname + window.location.search) {
    navigate(newUrl, { replace: true })
  }
}
