import React, { memo, useEffect, useMemo, useRef } from 'react'
import { ActivityIndicator, Image } from 'react-native'
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { Center, VStack } from 'native-base'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { useLazyDetailPoiQuery } from '../../../services/modules/ride'

type DetailStopBottomSheetProps = {
  t: Function
  id: string
  onPress: (value: [number, number]) => void
  setPoiId: (value: string) => void
}

export const PoiBottomSheet = memo(
  ({ t, id, onPress, setPoiId }: DetailStopBottomSheetProps) => {
    const snapPoints = useMemo(() => ['60%'], [])
    const [trigger, result] = useLazyDetailPoiQuery()
    const detailPoiBottomSheetRef = useRef<BottomSheetModal | null>(null)
    const handleSheetChange = (index: number) => {
      !index && trigger(id)
      index < 0 && setPoiId('')
    }

    useEffect(() => {
      detailPoiBottomSheetRef.current?.present()
    }, [])

    return (
      <BottomSheetModal
        index={0}
        ref={detailPoiBottomSheetRef}
        snapPoints={snapPoints}
        style={{ paddingHorizontal: 16, flex: 1 }}
        onChange={handleSheetChange}
      >
        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flex: 1 }}
        >
          {result?.isFetching ? (
            <Center flex={1}>
              <ActivityIndicator size="small" color={Colors.text} />
            </Center>
          ) : (
            <VStack mt="2" space="2">
              <Text size={22} font="montserrat-medium" color={Colors.text}>
                {result?.data?.content?.title}
              </Text>
              <Image
                source={{ uri: result?.data?.content?.image }}
                style={{ height: 200 * scaleH, width: '100%' }}
              />
              <Text font="montserrat-medium" color={Colors.text}>
                {result?.data?.content?.address}
              </Text>
              <Text font="montserrat-medium" color={Colors.text}>
                {result?.data?.content?.mobile}
              </Text>
            </VStack>
          )}
        </BottomSheetScrollView>
        <Center
          px={18 * scaleW}
          pb="5"
          bgColor="transparent"
          position="absolute"
          bottom="1"
          zIndex={200}
          w={width_screen - 32}
        >
          <Button
            disabled={result?.isLoading}
            title={t('button.goToDestination').toUpperCase()}
            colorTitle={Colors.white}
            height={60 * scaleH}
            customContainer={{
              backgroundColor: Colors.green1000,
              borderRadius: 27 * scaleW,
              shadowColor: Colors.text,
              elevation: 5,
              shadowOffset: { width: -2, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
            onPress={() =>
              onPress([
                Number(result?.data?.content?.longitude),
                Number(result?.data?.content?.latitude),
              ])
            }
          />
        </Center>
      </BottomSheetModal>
    )
  }
)
