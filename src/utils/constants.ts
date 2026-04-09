const BASE_API_URL = import.meta.env.VITE_APP_BASE_API_URL
const FILE_SERVICE_API_URL = import.meta.env.VITE_APP_FILE_SERVICE_API_URL
const HTTP_REQUEST_TIMEOUT = import.meta.env.VITE_APP_HTTP_REQUEST_TIMEOUT
const CLOUD_FRONT_PATH = import.meta.env.VITE_CLOUD_FRONT_URL
const USER_ID = import.meta.env.VITE_X_USER_ID
const WHITE_LIST_URL = import.meta.env.VITE_APP_WHITE_LIST_URL ?? ''
const WHITE_LIST_ARRAY = WHITE_LIST_URL ? WHITE_LIST_URL.split(',') : []

const SortDirection = {
  Ascending: 'asc',
  Descending: 'desc'
}

export {
  BASE_API_URL,
  HTTP_REQUEST_TIMEOUT,
  SortDirection,
  FILE_SERVICE_API_URL,
  CLOUD_FRONT_PATH,
  USER_ID,
  WHITE_LIST_URL,
  WHITE_LIST_ARRAY
}
