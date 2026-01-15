import React from 'react'
import { Box, Center, HStack, VStack } from 'native-base'
import {
  LocationIcon,
  SendLocationIcon,
  ClockIcon,
  ArrowLocationicon,
} from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { scaleW, width_screen } from '../../../ultis/Dimensions'

export type ItemSearchLocationProps = {
  name: string
  full_address?: string
  place_formatted?: string
  feature_type: string
  distance: number
  search?: boolean
}

export const ItemSearchLocation = ({
  name,
  full_address,
  feature_type,
  distance,
  place_formatted,
  search,
}: ItemSearchLocationProps) => {
  return (
    <HStack
      borderBottomWidth={1}
      borderColor={Colors.grey600}
      py="2.5"
      space="2.5"
      alignItems="center"
      justifyContent="space-between"
    >
      <HStack alignItems="center" space="2.5">
        <VStack space="0.5" w="10">
          <Center
            w="10"
            h="10"
            bgColor={!search ? Colors.grey600 : 'transparent'}
            borderRadius="full"
          >
            {
              {
                poi: <LocationIcon />,
                street: <LocationIcon />,
                locality: <LocationIcon />,
                category: <ClockIcon />,
                brand: <ClockIcon />,
                search: <ArrowLocationicon />,
              }[feature_type]
            }
          </Center>
          {Boolean(distance) && distance > 0 && distance / 1000 < 1000 && (
            <Text
              size={12}
              font="montserrat-medium"
              color={search ? Colors.green1000 : Colors.textGray}
              style={{ overflow: 'hidden', textAlign: 'center' }}
              numberOfLines={1}
            >
              {Number(distance) / 1000}km
            </Text>
          )}
        </VStack>
        <VStack
          w={search ? width_screen - 90 * scaleW : width_screen - 130 * scaleW}
        >
          <Text
            font="montserrat-medium"
            color={Colors.text}
            style={{ overflow: 'hidden' }}
            numberOfLines={1}
          >
            {name}
          </Text>
          {(full_address || place_formatted) && (
            <Text
              size={14}
              font="montserrat-medium"
              color={Colors.textGray}
              style={{ overflow: 'hidden' }}
              numberOfLines={1}
            >
              {full_address || place_formatted}
            </Text>
          )}
        </VStack>
      </HStack>
      {search ? (
        <Box w="5" h="5" />
      ) : (
        <SendLocationIcon stroke={Colors.grey400} />
      )}
    </HStack>
  )
}
