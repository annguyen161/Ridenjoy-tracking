import React from 'react'
import { HStack } from 'native-base'
import { TouchableOpacity } from 'react-native'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { width_screen } from '../../../ultis/Dimensions'
import { Next } from '../../../theme/svgs'

export type LineTextContent = {
  textLeft: string
  textRight?: string
  t: Function
  onPressRight?: () => void
  uppercase?: boolean
}

export const LineTextContent = ({
  textLeft,
  textRight,
  t,
  onPressRight,
  uppercase,
}: LineTextContent) => {
  return (
    <HStack
      alignItems="center"
      justifyContent="space-between"
      w={width_screen - 16 * 2}
    >
      <Text
        size={18}
        font="montserrat-bold"
        color={Colors.text}
        uppercase={uppercase}
      >
        {t(textLeft)}
      </Text>
      {textRight && (
        <TouchableOpacity onPress={onPressRight}>
          <HStack>
            <Text size={14} font="montserrat-medium" color={Colors.green700}>
              {t(textRight)}
            </Text>
            <Next fill={Colors.green700} width={16} height={16} />
          </HStack>
        </TouchableOpacity>
      )}
    </HStack>
  )
}
