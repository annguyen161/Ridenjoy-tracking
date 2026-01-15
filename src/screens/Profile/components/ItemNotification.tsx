import React from 'react'
import { Box, HStack, VStack } from 'native-base'
import { NotificationType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { Next } from '../../../theme/svgs'
import { scaleW } from '../../../ultis/Dimensions'

type ItemNotificationProps = {
  data: NotificationType
}

export const ItemNotification = ({ data }: ItemNotificationProps) => {
  return (
    <HStack justifyContent="space-between" alignItems="center" bgColor="white">
      <HStack space="3">
        <Box
          w={3}
          h={3}
          mt="1"
          borderRadius="full"
          bgColor={!Boolean(data?.is_read) ? Colors.green1000 : 'transparent'}
        />
        <VStack space="2.5">
          <Text font="montserrat-medium" color={Colors.text}>
            {data?.title}
          </Text>
          <Text
            size={14}
            font="montserrat-medium"
            color={Colors.textGray}
            style={{ width: 300 * scaleW }}
          >
            {data?.description}
          </Text>
        </VStack>
      </HStack>
      <Next />
    </HStack>
  )
}
