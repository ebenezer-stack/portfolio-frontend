export function useGlobalLoader() {
  const visible = useState<boolean>('global-loader-visible', () => true)
  const routeLoading = useState<boolean>('global-loader-route', () => false)
  const message = useState<string>('global-loader-message', () => '')

  function show(customMessage = '') {
    message.value = customMessage
    visible.value = true
  }

  function hide() {
    visible.value = false
    message.value = ''
  }

  return {
    visible,
    routeLoading,
    message,
    show,
    hide
  }
}
