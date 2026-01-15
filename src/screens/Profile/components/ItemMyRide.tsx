import React from 'react'
import { TouchableOpacity } from 'react-native'
import { HStack, VStack, Box } from 'native-base'
import { Text } from '../../../components'
import { MyRideBikeIcon, ClockIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { kmUnit } from '../../../ultis/unitUtils'
import { HistoryRouteType } from '../../../../@types/type'

export type ItemMyRideProps = {
  t: Function
  data: HistoryRouteType
  onPress: () => void
}

export const ItemMyRide = ({ t, data, onPress }: ItemMyRideProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <HStack
        bgColor="white"
        px="4"
        py="2.5"
        justifyContent="space-between"
        borderRadius={12}
      >
        <VStack space="5">
          <HStack alignItems="center" space="3">
            <MyRideBikeIcon />
            <Text font="montserrat-medium" color={Colors.text}>
              {data?.time_start?.split(' ')?.[0]}
            </Text>
          </HStack>
          <HStack alignItems="center" space="3">
            <ClockIcon width={30} />
            <Text font="montserrat-medium" color={Colors.textDayTime}>
              {`${data?.time_start?.split(' ')?.[1]} - ${
                data?.time_end?.split(' ')?.[1]
              }`}
            </Text>
          </HStack>
          <HStack alignItems="center" space="3">
            <Box
              w={5}
              h={5}
              bgColor={Colors.green1000}
              borderRadius={4}
              mr="2.5"
            />
            <Text font="montserrat-bold" color={Colors.textDayTime}>
              {t('myRide.mileage')}
            </Text>
            <Text font="montserrat-bold" color={Colors.textDayTime}>
              {data?.distance}
              {kmUnit}
            </Text>
          </HStack>
        </VStack>
        {data?.is_complete === 1 && (
          <Text font="montserrat-medium" color={Colors.textDayTime}>
            {t('myRide.done')}
          </Text>
        )}
      </HStack>
    </TouchableOpacity>
  )
}
