import React, { memo, useMemo, useState } from 'react'
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { ActivityIndicator, StyleSheet, View, Image } from 'react-native'
import { useLazyDetailReportQuery } from '../../../services/modules/ride'
import { scaleH } from '../../../ultis/Dimensions'
import { timePost } from '../../../ultis/DateUtils'
import { BannerReport } from './BannerReport'

type DetailReportBottomSheetProps = {
  t: Function
  detailReportBottomSheetRef: React.MutableRefObject<BottomSheetModal | null>
  setShowReportSheet: React.Dispatch<React.SetStateAction<boolean>>
  id: React.MutableRefObject<string>
}

export const DetailReportBottomSheet = memo(
  ({
    t,
    detailReportBottomSheetRef,
    setShowReportSheet,
    id,
  }: DetailReportBottomSheetProps) => {
    const snapPoints = useMemo(() => ['50%'], [])
    const [trigger, result] = useLazyDetailReportQuery()
    const [isFetching, setIsFetching] = useState<boolean>(true)
    const handleSheetChange = (index: number) => {
      if (!index) {
        trigger(id?.current).then(() => setIsFetching(false))
        setShowReportSheet(true)
      } else {
        setShowReportSheet(false)
        setIsFetching(true)
      }
    }

    return (
      <>
        {!isFetching && (
          <BannerReport
            t={t}
            reportData={result?.data?.content as any}
            onClose={() => {}}
          />
        )}
        <BottomSheetModal
          index={0}
          ref={detailReportBottomSheetRef}
          snapPoints={snapPoints}
          style={{ paddingHorizontal: 16, flex: 1 }}
          onChange={handleSheetChange}
        >
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('ride.reporting').toUpperCase()}
          </Text>
          <BottomSheetScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flex: 1 }}
          >
            {isFetching ? (
              <View style={styles.center}>
                <ActivityIndicator size="small" color={Colors.text} />
              </View>
            ) : (
              <View style={styles.vstack}>
                <Text size={14} color={Colors.grey400} numberOfLines={1}>
                  {timePost(result?.data?.content?.updated_at)}
                </Text>
                <Text color={Colors.text} font="montserrat-medium">
                  {result?.data?.content?.detail}
                </Text>
                <Image
                  alt="Image Report"
                  style={styles.image}
                  source={{ uri: result?.data?.content?.image }}
                />
              </View>
            )}
          </BottomSheetScrollView>
        </BottomSheetModal>
      </>
    )
  }
)

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  image: {
    height: 313 * scaleH,
  },
  vstack: {
    marginTop: 8 * scaleH,
    gap: 8 * scaleH,
  },
})
