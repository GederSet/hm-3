import { Option } from 'components/MultiDropdown'
import { API_ENDPOINTS } from 'config/api'
import { axiosInstance } from 'config/instance'
import { action, computed, makeObservable, observable } from 'mobx'
import qs from 'qs'
import { Meta } from 'utils/meta'

type PrivateFields =
  | '_params'
  | '_categories'
  | '_categoryLoading'
  | '_categoryValue'
  | '_pageCount'
  | '_currentPage'
  | '_pageSize'

type CategoryTypeApi = {
  documentId: string
  title: string
}
type CategoryTypeModel = {
  key: string
  value: string
}
type PaginationApi = {
  page: number
  pageCount: number
  pageSize: number
}

export default class QueryParamsStore {
  private _params: qs.ParsedQs = {}
  private _search: string = ''
  private _categories: Option[] = []
  private _categoryValue: Option[] = []
  private _categoryLoading: Meta = Meta.initial
  private _pageCount: number = 1
  private _currentPage: number = 1
  private _pageSize: number = 10

  constructor() {
    makeObservable<QueryParamsStore, PrivateFields>(this, {
      _params: observable.ref,
      _categories: observable,
      _categoryValue: observable,
      _categoryLoading: observable,
      _pageCount: observable,
      _currentPage: observable,
      _pageSize: observable,

      categories: computed,
      categoryValue: computed,
      params: computed,
      pageCount: computed,
      currentPage: computed,
      pageSize: computed,

      clear: action,
      setSearch: action,
      setCategory: action,
      setPagination: action,
      setPage: action,
    })
  }

  get params() {
    return this._params
  }

  get categories() {
    return this._categories
  }

  get categoryValue() {
    return this._categoryValue
  }

  get pageCount() {
    return this._pageCount
  }

  get currentPage() {
    return this._currentPage
  }

  get pageSize() {
    return this._pageSize
  }

  async getCategories() {
    this._categoryLoading = Meta.loading
    this._categories = []

    try {
      const { data } = await axiosInstance.get(API_ENDPOINTS.CATEGORIES)

      const filteredOptions = data.data.map((option: CategoryTypeApi) => ({
        key: option.documentId,
        value: option.title,
      }))

      this._categoryLoading = Meta.success
      this._categories = filteredOptions
    } catch (err) {
      this._categoryLoading = Meta.error
    }
  }

  clear() {
    this._params = {}
  }

  getParam(
    key: string
  ): string | qs.ParsedQs | (string | qs.ParsedQs)[] | undefined {
    return this._params[key]
  }

  setSearch(value: string) {
    const searchString = value.startsWith('?') ? value.slice(1) : value

    // чтобы можно было писать так: search=testName
    // или сразу так: testName
    const searchValue = searchString.includes('=')
      ? decodeURIComponent(searchString.split('=')[1])
      : decodeURIComponent(searchString)

    this._params = {
      ...this._params,
      search: searchValue || undefined,
    }

    this._search = searchValue

    const query = qs.stringify(this._params, { encodeValuesOnly: true })
    const newUrl = `${window.location.pathname}?${query}`
    window.history.replaceState(null, '', newUrl)
  }

  setCategory(categories: CategoryTypeModel[]) {
    this._categoryValue = categories

    this._params = {
      ...this._params,
      categories: categories,
    }

    const query = qs.stringify(this._params, { encodeValuesOnly: true })
    const newUrl = `${window.location.pathname}?${query}`
    window.history.replaceState(null, '', newUrl)
  }

  setPagination(pagination?: PaginationApi) {
    if (!pagination) {
      this._currentPage = 1
      this._pageCount = 0
      const { pagination, ...rest } = this._params
      this._params = rest
    } else {
      this._currentPage = pagination.page
      this._pageCount = pagination.pageCount
      this._params = {
        ...this._params,
        pagination: {
          page: String(pagination.page),
          pageSize: String(pagination.pageSize),
        },
      }
    }

    const query = qs.stringify(this._params, { encodeValuesOnly: true })
    const newUrl = `${window.location.pathname}?${query}`
    window.history.replaceState(null, '', newUrl)
  }

  setPage(page: number) {
    this._currentPage = page

    this._params = {
      ...this._params,
      pagination: {
        ...(this._params.pagination as any),
        page: String(page),
      },
    }

    const query = qs.stringify(this._params, { encodeValuesOnly: true })
    const newUrl = `${window.location.pathname}?${query}`
    window.history.replaceState(null, '', newUrl)
  }
}
