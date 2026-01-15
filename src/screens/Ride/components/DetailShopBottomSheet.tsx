import React, { useMemo, useRef } from 'react'
import { HStack } from 'native-base'
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { RenderHTML } from 'react-native-render-html'
import { Text, Button } from '../../../components'
import { ServiceType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { StopListType } from '../../../services/modules/enjoy'
import { StyleSheet } from 'react-native'
import FastImage from 'react-native-fast-image'

type DetailShopBottomSheetProps = {
  data: StopListType & ServiceType
  t: Function
  setOpenMobilityMode: (value: boolean) => void
  setShowSelectRoute: (value: boolean) => void
}

export const DetailShopBottomSheet = ({
  data,
  t,
  setOpenMobilityMode,
  setShowSelectRoute,
}: DetailShopBottomSheetProps) => {
  const bottomSheetRef = useRef<BottomSheet>(null)
  const snapPoints = useMemo(() => ['40%', '80%'], [])

  return (
    <>
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        style={{ paddingHorizontal: 16 }}
      >
        <BottomSheetScrollView showsVerticalScrollIndicator={false}>
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('enjoy.joyStops').toUpperCase()}
          </Text>
          <Text size={22} font="montserrat-medium" color={Colors.text}>
            {data?.parking_name || data?.name}
          </Text>
          <FastImage
            source={{
              uri: data?.images?.[0],
              cache: FastImage.cacheControl.immutable,
            }}
            style={{ height: 200 * scaleH, width: '100%' }}
          />
          <RenderHTML
            contentWidth={width_screen}
            source={{ html: data?.description as string }}
            baseStyle={{ paddingBottom: 80 * scaleH }}
          />
        </BottomSheetScrollView>
      </BottomSheet>
      <HStack
        px={25 * scaleW}
        pb="5"
        bgColor="transparent"
        position="absolute"
        bottom="0"
        zIndex={200}
        w={width_screen}
        justifyContent="space-between"
      >
        <Button
          title={t('button.selectStartLocation').toUpperCase()}
          colorTitle={Colors.white}
          height={60 * scaleH}
          width={width_screen / 2 - 35 * scaleW}
          customContainer={styles.buttonStyle}
          onPress={() => setShowSelectRoute(true)}
        />
        <Button
          title={t('button.goToDestination').toUpperCase()}
          colorTitle={Colors.white}
          height={60 * scaleH}
          width={width_screen / 2 - 35 * scaleW}
          customContainer={styles.buttonStyle}
          onPress={() => setOpenMobilityMode(true)}
        />
      </HStack>
    </>
  )
}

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
