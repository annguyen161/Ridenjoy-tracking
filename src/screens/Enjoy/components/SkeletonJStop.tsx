import React from 'react'
import { HStack, Skeleton, VStack } from 'native-base'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'

export const SkeletonJStop = () => (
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
    <Skeleton w={width_screen - 32} h={150 * scaleH} borderRadius={20} />
    <Skeleton w={width_screen - 32} h={150 * scaleH} borderRadius={20} />
  </VStack>
)
