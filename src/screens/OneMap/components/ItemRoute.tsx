import React from 'react'
import { HStack, VStack } from 'native-base'
import { BicycleIcon, WalkRouteIcon } from '../../../theme/svgs'
import { RouteLineOneMapType } from '../../../../@types/type'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { TouchableOpacity } from 'react-native'
import { modeRoute } from '../../../ultis/Array'

type ItemRouteProps = {
  t: Function
  data: RouteLineOneMapType['routeSummary']
  borderBottom: boolean
  onPressItem: () => void
  selectMobilityMode: string
}

export const ItemRoute = ({
  t,
  data,
  borderBottom,
  onPressItem,
  selectMobilityMode,
}: ItemRouteProps) => {
  return (
    <TouchableOpacity onPress={onPressItem} style={{ width: '100%' }}>
      <HStack
        justifyContent="space-between"
        borderBottomWidth={borderBottom ? 1 : 0}
        borderColor={Colors.grey1000}
        pb="5"
        px="5"
      >
        <VStack>
          {selectMobilityMode === 'walk' ? <WalkRouteIcon /> : <BicycleIcon />}
          <Text color={Colors.text}>
            {t('ride.km', {
              distance: (data?.total_distance / 1000).toFixed(1),
            })}
          </Text>
        </VStack>
        <Text color={Colors.text}>
          {t('ride.time', {
            hour: Math.floor(data?.total_time / 3600),
            min: ((data?.total_time / 60) % 60).toFixed(0),
          })}
        </Text>
      </HStack>
    </TouchableOpacity>
  )
}
