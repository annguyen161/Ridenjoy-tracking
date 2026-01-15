/**
 * This file contains the application's variables.
 *
 * Define color, sizes, etc. here instead of duplicating them throughout the components.
 * That allows to change them more easily later on.
 */

import { ThemeNavigationColors } from '../../@types/theme'

/**
 * Colors
 */
export const Colors = {
  transparent: 'rgba(0,0,0,0)',
  primaryBgColors: '#F6F6F6',
  white: '#ffffff',
  blueText: '#215CE0',
  bgGray: '#f6f6f6',
  //Typography
  border: '#EAEAEA',
  textGrey: '#898989',
  grey1000: '#B9B9B9',
  grey800: '#D1D1D1',
  grey600: '#F4F3F3',
  grey400: '#928899',
  grey200: '#8F9BB3',
  primary: '#4786FF',
  success: '#28a745',
  error: '#dc3545',
  text: '#171717',
  black: '#000000',
  textGray: '#666666',
  //ComponentColors
  circleButtonBackground: '#E1E1EF',
  circleButtonColor: '#44427D',
  levelText: '#4786FF',
  textSub: '#707172',
  textBody: '#010E08',
  secondary: '#F5783D',
  textTitle: '#2F2F2F',
  blue: '#277DFF',
  green1000: '#4BB363',
  green900: '#61AB32',
  green800: '#21CEA5',
  green700: '#30A7A9',
  green100: 'rgba(74,178,98,.12)',
  red1000: '#ff0000',
  red600: '#EB0F53',
  red800: '#f52c29',
  yellow1000: '#FEDE3C',
  yellowBottomBar: '#F1CA1D',
  bgSpinnerLight: 'rgba(255,255,255,.69)',
  modalRunBackground: '#f9f9f9',
  pink1000: '#ED2663',
  pink500: '#FD6B54',
  pink300: '#f9a8d4',
  orange300: '#fdba74',
  textDayTime: '#979797',
  activeDot: '#3E2F25',
  inactiveDot: '#d6d6d6',
  yellowButton: '#EAA22E',
  greyBorder: '#707070',
  vouchers: 'rgba(0,0,0,0.49)',
  borderList: '#EAEAEA',
  blackText: '#2C2C2C',
  greyText: '#919191',
  blueText100: '#4885E0',
  lightBlue: '#03A7A9',
  greyCoupon: '#9B9B9B',
  textDescCollectedPoint: '#4A4A4A',
  text600: '#333333',
  textJoyPoint: '#74685C',
  descriptionReport: '#BCBCBC',
  borderUploadPicture: '#B0E1A2',
  warning: '#F79C40',
  report: {
    purple500: '#653FFF',
    pink1000: '#FF005E',
    pink500: '#FB786F',
    green500: '#21CEA5',
    yellow500: '#FECE02',
  },
  bgCloseIcon: '#d5d5d5',
  grayBgBottom: '#f2f2f0',
  lineMap: '#01b150',
  grayCollect: '#D3D3D3',
}

export const NavigationColors: Partial<ThemeNavigationColors> = {
  primary: Colors.primary,
  background: '#EFEFEF',
  card: '#EFEFEF',
}

/**
 * FontSize
 */
export const FontSize = {
  tiny: 14,
  small: 16,
  regular: 20,
  large: 40,
}

/**
 * Metrics Sizes
 */
const tiny = 10
const small = tiny * 2 // 20
const regular = tiny * 3 // 30
const large = regular * 2 // 60
export const MetricsSizes = {
  tiny,
  small,
  regular,
  large,
}

export default {
  Colors,
  NavigationColors,
  FontSize,
  MetricsSizes,
}
