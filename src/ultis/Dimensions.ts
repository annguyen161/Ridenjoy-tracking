import { Dimensions, PixelRatio } from 'react-native'
import DeviceInfo from 'react-native-device-info';
import { ListIOSDevice } from './constantUtil'
const { width, height } = Dimensions.get('window')

const width_current = 428
const height_current = 926

const scaleW = width / width_current
const scaleH = height / height_current
const width_screen = width
const height_screen = height
const maxWidthElement = 344 * scaleH

const normalize = (size: number, multiplier = 2) => {
  return Math.round(
    PixelRatio.roundToNearestPixel(size * (width / height) * multiplier)
  )
}

const handleCheckOfOldDevice = () => {
  const oldIOSDevice = [
    ListIOSDevice.IPSE, 
    ListIOSDevice.IP6, 
    ListIOSDevice.IP6_PLUS,
    ListIOSDevice.IP6_S,
    ListIOSDevice.IP6_S_PLUS,
    ListIOSDevice.IP7,
    ListIOSDevice.IP7_PLUS,
    ListIOSDevice.IP8,
    ListIOSDevice.IP8_PLUS,
  ]
  const model = DeviceInfo.getModel()
  return oldIOSDevice.includes(model)
}

export {
  scaleW,
  scaleH,
  width_screen,
  height_screen,
  maxWidthElement,
  normalize,
  handleCheckOfOldDevice
}
