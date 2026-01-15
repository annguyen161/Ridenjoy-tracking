import { HStack, Skeleton, VStack } from 'native-base'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type SkeletonItemCheckoutProps = {}
export const SkeletonItemCheckout = ({}: SkeletonItemCheckoutProps) => {
  return (
    <VStack bgColor="white" borderRadius={20 * scaleH} p="5" space="3">
      <Skeleton w={200 * scaleW} h={20 * scaleH} borderRadius={12 * scaleH} />
      <HStack space="3">
        <Skeleton
          w={110 * scaleW}
          h={110 * scaleH}
          borderRadius={12 * scaleH}
        />
        <VStack justifyContent="space-between" flex={1}>
          <VStack space="1">
            <Skeleton
              w={175 * scaleW}
              h={18 * scaleH}
              borderRadius={12 * scaleH}
            />
            <Skeleton
              w={150 * scaleW}
              h={14 * scaleH}
              borderRadius={12 * scaleH}
            />
          </VStack>
          <HStack alignItems="center" justifyContent="space-between">
            <Skeleton
              w={75 * scaleW}
              h={16 * scaleH}
              borderRadius={12 * scaleH}
            />
            <Skeleton
              w={100 * scaleW}
              h={16 * scaleH}
              borderRadius={12 * scaleH}
            />
          </HStack>
        </VStack>
      </HStack>
    </VStack>
  )
}
