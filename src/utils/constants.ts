const BASE_API_URL = import.meta.env.VITE_APP_BASE_API_URL
const HTTP_REQUEST_TIMEOUT= import.meta.env.VITE_APP_HTTP_REQUEST_TIMEOUT
const API_KEY = import.meta.env.VITE_APP_API_KEY
// const API_PIS_ADD_PRODUCT_URL = import.meta.env.VITE_APP_API_PIS_ADD_PRODUCT_URL

const SortDirection = {
  Ascending: 'asc',
  Descending: 'desc'
}

export {
  BASE_API_URL,
  HTTP_REQUEST_TIMEOUT,
  SortDirection,
  API_KEY,
  // API_PIS_ADD_PRODUCT_URL,
}
