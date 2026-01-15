import Toast from 'react-native-toast-message'

type ToastProps = {
  title?: string
  message?: string
}

export const showSuccessToast = ({ title, message }: ToastProps) => {
  Toast.show({
    type: 'success',
    text1: title,
    text2: message,
  })
}

export const showToastError = ({ title, message }: ToastProps) => {
  Toast.show({
    type: 'error',
    text1: title,
    text2: message,
  })
}

export const showToastInfo = ({ title, message }: ToastProps) => {
  Toast.show({
    type: 'info',
    text1: title,
    text2: message,
  })
}
