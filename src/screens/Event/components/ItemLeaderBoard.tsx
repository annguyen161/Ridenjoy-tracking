import React from 'react'
import { HStack, VStack } from 'native-base'
import { Image } from 'react-native'
import { Text } from '../../../components'
import { LeaderBoardType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'

export type ItemLeaderBoardProps = {
  data: LeaderBoardType
  t: Function
  userId?: string
}

export const ItemLeaderBoard = ({ data, t, userId }: ItemLeaderBoardProps) => {
  return (
    <HStack
      justifyContent="space-between"
      alignItems="center"
      px="4"
      py="3"
      bgColor="rgba(255,255,255,.85)"
      borderRadius={14}
      borderWidth={data?.user_id === userId ? 2 : 0}
      borderColor={data?.user_id === userId ? Colors.blue : 'transparent'}
    >
      <HStack space="5" alignItems="center">
        <Text size={20} font="montserrat-bold" color={Colors.text}>
          {data?.top}
        </Text>
        <HStack space="3" alignItems="center">
          <Image
            source={{ uri: data?.users?.profile_image }}
            style={{ width: 40, height: 40 }}
            borderRadius={20}
          />
          <Text size={18} font="montserrat-bold" color={Colors.text}>
            {data?.name?.length > 13
              ? `${data?.name.substring(0, 13)}...`
              : data?.name}
          </Text>
        </HStack>
      </HStack>
      <VStack alignItems="flex-end">
        <Text size={14} color={Colors.lineMap}>
          {t('leaderBoard.distance', { distance: (data?.distance).toFixed(2) })}
        </Text>
        <Text size={14} color={Colors.textJoyPoint}>
          {t('leaderBoard.joyPoint', { point: data?.joy_point })}
        </Text>
      </VStack>
    </HStack>
  )
}
