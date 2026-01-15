import React from 'react'
import { Flex, HStack, Skeleton, VStack } from 'native-base'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'

export const SkeletonJShop = () => {
  return (
    <VStack space="3">
      <Skeleton w={width_screen - 32} borderRadius={20} h={210 * scaleH} />
      <Skeleton w={20} h={5} borderRadius={20} />
      <HStack justifyContent="space-between" w={width_screen - 32}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton
            key={index}
            w={125 * scaleW}
            h={90 * scaleH}
            borderRadius={20}
          />
        ))}
      </HStack>
      <Skeleton w={20} h={5} borderRadius={20} />
      <Flex
        flex={1}
        flexDirection="row"
        flexWrap="wrap"
        justifyContent="space-between"
      >
        <Skeleton
          h={270 * scaleH}
          w={width_screen / 2 - 16 - 8}
          borderRadius={20}
        />
        <Skeleton
          h={220 * scaleH}
          w={width_screen / 2 - 16 - 8}
          borderRadius={20}
        />
      </Flex>
    </VStack>
  )
}
