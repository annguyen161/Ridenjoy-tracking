import { Linking, Platform } from 'react-native'

export const callPhone = (phone: string | undefined) => {
  if (Platform.OS !== 'android') {
    return Linking.openURL(`telprompt:${phone}`)
  } else {
    return Linking.openURL(`tel:${phone}`)
  }
}
