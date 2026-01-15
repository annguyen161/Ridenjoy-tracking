import React, { memo, useEffect, useMemo, useRef } from 'react'
import { ActivityIndicator, Image, StyleSheet } from 'react-native'
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { Center, HStack, VStack } from 'native-base'
import RenderHTML from 'react-native-render-html'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { useLazyDetailHotspotQuery } from '../../../services/modules/discover'
import { StopListType } from '../../../services/modules/enjoy'

type DetailStopBottomSheetProps = {
  t: Function
  id: string
  onPress: () => void
  setHotspotId: (value: string) => void
  onPressSelectAtStartLocation?: (value: StopListType) => void
  collectPoint?: boolean
}

export const HotspotBottomSheet = memo(
  ({
    t,
    id,
    onPress,
    setHotspotId,
    onPressSelectAtStartLocation,
    collectPoint,
  }: DetailStopBottomSheetProps) => {
    const snapPoints = useMemo(() => ['80%'], [])
    const [trigger, result] = useLazyDetailHotspotQuery()
    const detailHotspotBottomSheetRef = useRef<BottomSheetModal | null>(null)
    const handleSheetChange = (index: number) => {
      !index && trigger(id)
      index < 0 && setHotspotId('')
    }

    useEffect(() => {
      detailHotspotBottomSheetRef.current?.present()
    }, [])

    return (
      <BottomSheetModal
        key={id}
        index={0}
        ref={detailHotspotBottomSheetRef}
        snapPoints={snapPoints}
        style={{ paddingHorizontal: 16, flex: 1 }}
        onChange={handleSheetChange}
      >
        <BottomSheetScrollView showsVerticalScrollIndicator={false}>
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('home.hotspot').toUpperCase()}
          </Text>
          {result?.isFetching ? (
            <Center flex={1}>
              <ActivityIndicator size="small" color={Colors.text} />
            </Center>
          ) : (
            <VStack mt="2" space="2" pb={70 * scaleH}>
              <Text size={22} font="montserrat-medium" color={Colors.text}>
                {result?.data?.content?.hotspot_name}
              </Text>
              <Image
                source={{ uri: result?.data?.content?.images?.[0] }}
                style={{ height: 200 * scaleH, width: '100%' }}
              />
              <RenderHTML
                contentWidth={width_screen}
                source={{ html: result?.data?.content?.description as string }}
              />
            </VStack>
          )}
        </BottomSheetScrollView>
        <HStack
          pb="5"
          bgColor="transparent"
          position="absolute"
          bottom="0"
          zIndex={200}
          w={width_screen - 32}
          justifyContent="space-between"
        >
          {!collectPoint && (
            <Button
              title={t('button.selectStartLocation').toUpperCase()}
              colorTitle={Colors.white}
              height={60 * scaleH}
              width={width_screen / 2 - 35 * scaleW}
              customContainer={styles.buttonStyle}
              onPress={() => {
                onPress()
                onPressSelectAtStartLocation?.(
                  result?.data?.content as StopListType
                )
              }}
            />
          )}
          <Button
            title={t('button.goToDestination').toUpperCase()}
            colorTitle={Colors.white}
            height={60 * scaleH}
            width={collectPoint ? '100%' : width_screen / 2 - 35 * scaleW}
            customContainer={styles.buttonStyle}
            onPress={onPress}
          />
        </HStack>
      </BottomSheetModal>
    )
  }
)

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: Colors.green1000,
    borderRadius: 27 * scaleW,
    shadowColor: Colors.text,
    elevation: 5,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
})
