import React, { memo } from 'react'
import { useTranslation } from 'react-i18next'
import {
  ColorValue,
  Platform,
  StyleProp,
  Text,
  TextProps,
  TextStyle,
} from 'react-native'
import { scaleH } from '../../ultis/Dimensions'

export interface MyTextProps extends TextProps {
  style?: StyleProp<TextStyle>
  size?: number
  font?:
    | 'bold'
    | 'medium'
    | 'normal'
    | 'montserrat-medium'
    | 'montserrat-bold'
    | 'argon-medium'
  status?: 'basic' | 'body' | 'white' | 'waring' | 'danger'
  children?: any
  marginLeft?: number
  marginRight?: number
  marginTop?: number | string
  marginBottom?: number
  marginVertical?: number
  marginHorizontal?: number
  opacity?: number
  maxWidth?: number | string
  lineHeight?: number
  uppercase?: boolean
  lowercase?: boolean
  capitalize?: boolean
  none?: boolean
  left?: boolean
  right?: boolean
  center?: boolean
  underline?: boolean
  bold?: boolean
  italic?: boolean
  color?: ColorValue | undefined
}

const getFontFamily = (
  font:
    | 'bold'
    | 'medium'
    | 'normal'
    | 'montserrat-medium'
    | 'montserrat-bold'
    | 'argon-medium'
):
  | 'Ubuntu-Regular'
  | 'Ubuntu-Medium'
  | 'Ubuntu-Bold'
  | 'Montserrat-Medium'
  | 'Montserrat-Bold'
  | 'Argon-Medium'
  | 'Argon-Regular'
  | 'NotoSansSC-Bold' => {
  switch (font) {
    case 'bold':
      return 'Ubuntu-Bold'
    case 'medium':
      return 'Ubuntu-Medium'
    case 'normal':
      return 'Ubuntu-Regular'
    case 'montserrat-medium':
      return 'Montserrat-Medium'
    case 'montserrat-bold':
      return 'Montserrat-Bold'
    case 'argon-medium':
      return Platform.OS === 'ios' ? 'Argon-Regular' : 'Argon-Medium'
    default:
      return 'Ubuntu-Regular'
  }
}

export default memo(
  ({
    marginLeft,
    marginRight,
    marginTop,
    marginBottom,
    marginVertical,
    marginHorizontal,
    opacity,
    uppercase,
    lowercase,
    capitalize,
    none,
    left,
    right,
    center,
    underline,
    bold,
    italic,
    size = 16,
    lineHeight,
    font = 'normal',
    status = 'basic',
    children,
    maxWidth,
    style,
    color,
    ...rest
  }: MyTextProps) => {
    const { i18n } = useTranslation()

    let textAlign: 'left' | 'center' | 'right' | 'auto' | 'justify' | 'left'

    i18n.language === 'sa'
      ? (textAlign = 'left')
      : left
      ? (textAlign = 'left')
      : right
      ? (textAlign = 'right')
      : center
      ? (textAlign = 'center')
      : (textAlign = 'left')

    let textTransform: 'uppercase' | 'lowercase' | 'capitalize' | 'none'

    uppercase
      ? (textTransform = 'uppercase')
      : lowercase
      ? (textTransform = 'lowercase')
      : capitalize
      ? (textTransform = 'capitalize')
      : none
      ? (textTransform = 'none')
      : (textTransform = 'none')

    let textDecorationLine:
      | 'none'
      | 'underline'
      | 'line-through'
      | 'underline line-through'
    underline
      ? (textDecorationLine = 'underline')
      : (textDecorationLine = 'none')

    let fontStyle: 'normal' | 'italic'
    italic ? (fontStyle = 'italic') : (fontStyle = 'normal')

    return (
      <Text
        allowFontScaling={false}
        style={[
          {
            color: color,
            fontFamily: getFontFamily(font),
            fontSize: size * scaleH,
            lineHeight: lineHeight ?? size * scaleH * 1.4,
            marginLeft: marginLeft,
            marginRight: marginRight,
            marginTop: marginTop,
            marginBottom: marginBottom,
            marginVertical: marginVertical,
            marginHorizontal: marginHorizontal,
            opacity: opacity,
            textAlign: textAlign,
            maxWidth: maxWidth,
            textTransform: textTransform,
            textDecorationLine: textDecorationLine,
            fontStyle: fontStyle,
          },
          style,
        ]}
        {...rest}
      >
        {children}
      </Text>
    )
  }
)
