import React from 'react'
import { HStack } from 'native-base'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { RouteDetailType } from '../RideScreen'

export type ItemOptionRouteProps = {
  mainRouteId: number
  item: RouteDetailType
  index: number
  t: Function
}

export const ItemOptionRoute = ({
  mainRouteId,
  item,
  index,
  t,
}: ItemOptionRouteProps) => {
  return (
    <HStack space="2.5" alignItems="center">
      <Text
        font="montserrat-medium"
        size={(mainRouteId ? item?.id !== mainRouteId : index !== 0) ? 18 : 22}
        color={Colors.text}
      >
        {`${t('ride.option')} ${index + 1}:`}
      </Text>
      <Text
        size={(mainRouteId ? item?.id !== mainRouteId : index !== 0) ? 18 : 22}
        color={Colors.text}
      >
        {t('ride.mins', { mins: Number(item?.duration).toFixed(1) })}
      </Text>
      <Text
        size={(mainRouteId ? item?.id !== mainRouteId : index !== 0) ? 18 : 22}
        color={Colors.textGray}
      >
        ({t('ride.km', { distance: item?.distance })})
      </Text>
    </HStack>
  )
}
