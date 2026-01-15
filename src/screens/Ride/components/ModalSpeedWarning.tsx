import React from 'react'
import { Center, HStack, VStack } from 'native-base'
import { Colors } from '../../../theme/Variables'
import { height_screen, scaleH, width_screen } from '../../../ultis/Dimensions'
import { Text } from '../../../components'
import { SpeedWarningIcon } from '../../../theme/svgs'

type ModalSpeedWarningProps = {
  t: Function
}

export const ModalSpeedWarning = ({ t }: ModalSpeedWarningProps) => {
  return (
    <Center
      position="absolute"
      height={height_screen * 0.23}
      w={width_screen}
      top={55 * scaleH}
      zIndex={1}
    >
      <HStack
        bgColor={Colors.warning}
        py="3"
        px="5"
        borderWidth={2}
        borderColor="white"
        alignItems="center"
        space="2"
      >
        <SpeedWarningIcon />
        <VStack space="1">
          <Text font="montserrat-bold" size={18} color={Colors.white} center>
            {t('ride.speedWarningTitle')}
          </Text>
          <Text font="montserrat-bold" size={12} color={Colors.white} center>
            {t('ride.speedWarningContent')}
          </Text>
        </VStack>
      </HStack>
    </Center>
  )
}
