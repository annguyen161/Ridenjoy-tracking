import { StyleSheet, View } from 'react-native'
import React, { memo, useState } from 'react'
import { Marker } from 'react-native-maps'
import { Center } from 'native-base'
import FastImage from 'react-native-fast-image'
import { BottomSheetModal } from '@gorhom/bottom-sheet'
import { ServiceAroundUserProps } from '../../OneMap/components/ServiceAroundUser'
import { LocationIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { StopBottomSheet } from '../../OneMap/components/StopBottomSheet'
import { useHotspotQuery } from '../../../services/modules/discover'
import { HotspotBottomSheet } from '../../OneMap/components/HotspotBottomSheet'
import { scaleH } from '../../../ultis/Dimensions'

type ServiceAroundUserCollectPointProps = {
  idReportSelected: React.MutableRefObject<string>
  detailReportBottomSheetRef: React.MutableRefObject<BottomSheetModal | null>
} & Partial<ServiceAroundUserProps>

export const ServiceAroundUserCollectPoint = memo(
  ({
    reportList,
    stopList,
    idReportSelected,
    detailReportBottomSheetRef,
    onPress,
    t,
  }: ServiceAroundUserCollectPointProps) => {
    const { data: dataHotspot } = useHotspotQuery(1)
    const [stopId, setStopId] = useState<string>('')
    const [hotspotId, setHotspotId] = useState<string>('')

    return (
      <>
        {stopList?.content?.map((item, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: Number(item?.location?.[1]),
              longitude: Number(item?.location?.[0]),
            }}
            onPress={() => setStopId(item?.id as string)}
            children={
              <View style={styles.center}>
                <FastImage
                  source={{
                    uri: item?.images?.[0],
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.imageStop}
                />
                <LocationIcon fill={Colors.green1000} width={46} height={46} />
                <View style={[styles.center, styles.iconName]}>
                  <Text size={14} font="montserrat-medium" color={Colors.text}>
                    {item?.parking_name}
                  </Text>
                </View>
              </View>
            }
          />
        ))}
        {reportList?.content?.map((item, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: item?.coordinates?.[1],
              longitude: item?.coordinates?.[0],
            }}
            onPress={() => {
              idReportSelected.current = item?.id
              detailReportBottomSheetRef.current?.present()
            }}
            children={
              <FastImage
                source={{
                  uri: item?.titles?.icon,
                  cache: FastImage.cacheControl.immutable,
                }}
                style={{ height: 35, width: 35 }}
              />
            }
          />
        ))}
        {dataHotspot?.content?.data?.map((item, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: Number(item?.location?.[1]),
              longitude: Number(item?.location?.[0]),
            }}
            onPress={() => setHotspotId(item?.id as string)}
            children={
              <View style={styles.center}>
                <FastImage
                  source={{
                    uri: item?.images?.[0],
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.imageStop}
                />
                <LocationIcon fill={Colors.green1000} width={46} height={46} />
                <View style={[styles.center, styles.iconName]}>
                  <Text size={14} font="montserrat-medium" color={Colors.text}>
                    {item?.hotspot_name}
                  </Text>
                </View>
              </View>
            }
          />
        ))}
        {stopId && (
          <StopBottomSheet
            t={t as Function}
            onPress={() => {
              setStopId('')
              onPress?.()
            }}
            id={stopId}
            setStopId={setStopId}
            collectPoint
          />
        )}
        {hotspotId && (
          <HotspotBottomSheet
            t={t as Function}
            onPress={() => {
              setHotspotId('')
              onPress?.()
            }}
            id={hotspotId}
            setHotspotId={setHotspotId}
            collectPoint
          />
        )}
      </>
    )
  }
)

const styles = StyleSheet.create({
  imageStop: {
    width: 30 * scaleH,
    height: 30 * scaleH,
    position: 'absolute',
    top: 5,
    zIndex: 100,
    borderRadius: 15 * scaleH,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconName: {
    paddingVertical: 2,
    paddingHorizontal: 16,
    backgroundColor: Colors.bgSpinnerLight,
    borderRadius: 10,
  },
})
