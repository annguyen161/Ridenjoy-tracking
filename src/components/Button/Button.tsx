import React, { ReactElement, memo, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Animated,
  ColorValue,
  ImageSourcePropType,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native'
import { useTheme } from '../../hooks'
import Text, { MyTextProps } from '../Text/Text'
import { scaleH } from '../../ultis/Dimensions'
import { Colors } from '../../theme/Variables'

interface ButtonProps extends TouchableOpacityProps {
  title?: string
  colorTitle?: ColorValue | undefined
  source?: ImageSourcePropType
  width?: number | string
  height?: number | string
  customContainer?: any
  onPress?: () => void
  titleSize?: number
  disabled?: boolean
  iconLeft?: ReactElement
  uppercase?: boolean
  font?: MyTextProps['font']
  isLoading?: boolean
  isPressOne?: boolean
}

const Button: React.FC<ButtonProps> = ({
  title,
  colorTitle,
  source,
  width = '100%',
  height = 68 * scaleH,
  customContainer,
  onPress,
  titleSize = 20,
  disabled,
  iconLeft,
  uppercase = true,
  font = 'bold',
  isLoading = false,
  isPressOne,
}) => {
  const { Layout } = useTheme()
  const [pressed, setPressed] = useState(false)
  const animation = useRef(new Animated.Value(0)).current

  useEffect(() => {
    pressed &&
      Animated.timing(animation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }).start(() => {
        Animated.timing(animation, {
          toValue: 0.5,
          duration: 100,
          useNativeDriver: true,
        }).start(() => {
          Animated.timing(animation, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
          }).start(() => {
            onPress?.()
            animation.setValue(0)
            setTimeout(
              () => {
                setPressed(false)
              },
              isPressOne ? 100 : 0
            )
          })
        })
      })
  }, [pressed, animation])

  const animatedStyle = {
    transform: [
      {
        scale: animation.interpolate({
          inputRange: [0, 0.5, 1],
          outputRange: [1, 0.85, 1],
        }),
      },
    ],
  }

  return (
    <TouchableOpacity
      activeOpacity={1}
      style={{
        height: height,
        width: width,
        ...styles.buttonStyle,
        ...customContainer,
      }}
      disabled={disabled}
      onPress={() => !pressed && setPressed(true)}
    >
      {/* {source && (
        <Animated.Image
          style={[Layout.fullSize, Layout.absolute, animatedStyle]}
          source={source}
          resizeMode={'stretch'}
        ></Animated.Image>
      )} */}
      {iconLeft}
      {isLoading ? (
        <View style={styles.flex_1}>
          <ActivityIndicator size="small" color={Colors.white} />
        </View>
      ) : (
        <Animated.View style={[styles.animateStyle, animatedStyle]}>
          <Text
            center
            uppercase={uppercase}
            size={titleSize}
            font={font}
            color={colorTitle}
            marginBottom={2}
          >
            {title}
          </Text>
        </Animated.View>
      )}
    </TouchableOpacity>
  )
}

export default memo(Button)

const styles = StyleSheet.create({
  flex_1: {
    flex: 1,
  },
  buttonStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  animateStyle: {
    flex: 1,
    justifyContent: 'center',
  },
})
