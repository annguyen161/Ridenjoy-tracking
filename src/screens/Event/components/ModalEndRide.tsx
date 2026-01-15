import { Center } from 'native-base'
import React from 'react'
import { JoyPointSuccessIcon, JoypointIcon } from '../../../theme/svgs'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

export type ModalEndRideProps = {
  t: Function
  distance: number
  collectedPoint: number
  onPress: () => void
}

export const ModalEndRide = ({
  t,
  distance,
  collectedPoint,
  onPress,
}: ModalEndRideProps) => {
  return (
    <Center
      position="absolute"
      bgColor="white"
      zIndex={100}
      // borderRadius={20}
      top={32}
      left={5}
      right={5}
      px="16"
      pt="5"
      pb="10"
      shadow={3}
    >
      <Text
        size={22}
        font="montserrat-medium"
        color={Colors.text}
        marginBottom={40}
      >
        {t('collectPoint.wellDone')}
      </Text>
      <Center mb="10">
        <JoypointIcon
          style={{ position: 'absolute' }}
          width={110}
          height={110}
          fill={Colors.yellowBottomBar}
          fillBackground={Colors.yellowBottomBar}
          children={
            <Center position="absolute" w="100%" h="100%">
              <Text size={88} font="argon-medium" color={Colors.white} center>
                J
              </Text>
            </Center>
          }
        />
        <JoyPointSuccessIcon />
      </Center>
      <Text size={14} font="montserrat-medium" color={Colors.text} center>
        {t('collectPoint.descEndRide', {
          point: collectedPoint,
          coin: Math.floor(distance),
        })}
      </Text>
      <Button
        title={t('button.goToRanking')}
        colorTitle={Colors.white}
        customContainer={{
          backgroundColor: Colors.green1000,
          borderRadius: 20 * scaleW,
          height: 60 * scaleH,
          marginTop: 20,
          width: 300,
        }}
        onPress={onPress}
      />
    </Center>
  )
}
