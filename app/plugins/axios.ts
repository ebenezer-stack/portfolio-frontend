import axios from 'axios'

let interceptorsRegistered = false

export default defineNuxtPlugin(() => {
  const isLocal = import.meta.env.VITE_IS_LOCAL === 'true'
  const baseURL = isLocal
    ? import.meta.env.VITE_API_DEV_URL || ''
    : import.meta.env.VITE_APP_PROD_URL || ''
  const storageUrl = import.meta.env.VITE_STORAGE_URL || ''

  axios.defaults.baseURL = baseURL
  axios.defaults.timeout = 15_000
  axios.defaults.headers.common.Accept = 'application/json'

  if (!interceptorsRegistered) {
    interceptorsRegistered = true

    axios.interceptors.request.use((request) => {
      const locale = useCookie<string>('portfolio_locale')
      if (locale.value) {
        request.headers['Accept-Language'] = locale.value
      }
      return request
    })

    axios.interceptors.response.use(
      response => response,
      (error) => {
        if (import.meta.dev) {
          console.error('[Axios]', error.response?.status ?? 'NETWORK', error.config?.url, error.message)
        }
        return Promise.reject(error)
      }
    )
  }

  return {
    provide: {
      axios,
      storageUrl
    }
  }
})
