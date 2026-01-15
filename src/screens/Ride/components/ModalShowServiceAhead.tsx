import React, { ReactElement } from 'react'
import { Center, CloseIcon, HStack, VStack } from 'native-base'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { Colors } from '../../../theme/Variables'
import { height_screen, scaleH, width_screen } from '../../../ultis/Dimensions'
import { Text } from '../../../components'

export type ModalShowService = {
  title: string
  distanceAhead?: number
  description: string
  t: Function
  bgColor?: string
  iconLeft?: ReactElement
  onPressModal?: () => void
  onClose?: () => void
}

export const ModalShowService = ({
  title,
  distanceAhead,
  description,
  t,
  bgColor,
  iconLeft,
  onPressModal,
  onClose,
}: ModalShowService) => {
  return (
    <Center
      position="absolute"
      height={height_screen * 0.23}
      w={width_screen}
      top={65 * scaleH}
      zIndex={1}
    >
      <TouchableOpacity onPress={onPressModal} disabled={!onPressModal}>
        <HStack
          bgColor={bgColor || Colors.green1000}
          py="3"
          px="5"
          borderWidth={2}
          borderColor="white"
          // borderRadius={12}
        >
          {iconLeft}
          <VStack space="2">
            <VStack>
              <Text
                font="montserrat-bold"
                size={22}
                color={Colors.white}
                uppercase
                center
                style={{ width: 230 * scaleH }}
              >
                {t(title)}
              </Text>
              {distanceAhead && (
                <Text font="montserrat-bold" color={Colors.white} center>
                  {t('ride.withinmOfYou', { distance: distanceAhead })}
                </Text>
              )}
            </VStack>
            <Text font="montserrat-bold" size={14} color={Colors.white} center>
              {t(description)}
            </Text>
          </VStack>
        </HStack>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          backgroundColor: Colors.white,
          padding: 2,
          borderRadius: 100,
          position: 'absolute',
          top: -125 * scaleH,
          right: -150 * scaleH,
        }}
        onPress={onClose}
      >
        <CloseIcon fill={Colors.red600} />
      </TouchableOpacity>
    </Center>
  )
}
