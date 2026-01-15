import { Permission, RESULTS, request } from 'react-native-permissions'

type RequestPermissionProps = {
  permissionType: Permission
  handleGranted?: () => void
  handleUnavailable?: () => void
  handleDenied?: () => void
  handleError?: () => void
}

export const requestPermission = async ({
  permissionType,
  handleUnavailable,
  handleGranted,
  handleDenied,
  handleError,
}: RequestPermissionProps) => {
  try {
    const result = await request(permissionType)
    switch (result) {
      case RESULTS.UNAVAILABLE:
        handleUnavailable?.()
        break
      case RESULTS.GRANTED:
        handleGranted?.()
        break
      default:
        handleDenied?.()
        break
    }
  } catch (error) {
    handleError?.()
  }
}
