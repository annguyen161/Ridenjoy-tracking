import { StyleSheet } from 'react-native'
import React, { memo, useState } from 'react'
import { Marker } from 'react-native-maps'
import { Center } from 'native-base'
import FastImage from 'react-native-fast-image'
import { BottomSheetModal } from '@gorhom/bottom-sheet'
import { scaleH } from '../../../ultis/Dimensions'
import { LocationIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { StopListResponse, StopListType } from '../../../services/modules/enjoy'
import { ListReportResponse } from '../../../services/modules/ride'
import { StopBottomSheet } from './StopBottomSheet'
import { useHotspotQuery } from '../../../services/modules/discover'
import { HotspotBottomSheet } from './HotspotBottomSheet'

export type ServiceAroundUserProps = {
  stopList: StopListResponse | undefined
  reportList: ListReportResponse | undefined
  idReportSelected: React.MutableRefObject<string>
  detailReportBottomSheetRef: React.MutableRefObject<BottomSheetModal | null>
  t: Function
  onPress: () => void
  onPressSelectAtStartLocation: (value: StopListType) => void
}

export const ServiceAroundUser = memo(
  ({
    stopList,
    reportList,
    idReportSelected,
    detailReportBottomSheetRef,
    onPress,
    t,
    onPressSelectAtStartLocation,
  }: ServiceAroundUserProps) => {
    const { data: dataHotspot } = useHotspotQuery(1)
    const [stopId, setStopId] = useState<string>('')
    const [hotspotId, setHotspotId] = useState<string>('')

    return (
      <>
        {stopList?.content?.map((item, index) => (
          <Marker
            key={index}
            id="shopPoint"
            coordinate={{
              latitude: Number(item?.location?.[1]),
              longitude: Number(item?.location?.[0]),
            }}
            onPress={() => setStopId(item?.id as string)}
            children={
              <Center>
                <FastImage
                  source={{
                    uri: item?.images?.[0],
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.imageStop}
                />
                <LocationIcon fill={Colors.green1000} width={46} height={46} />
                <Center
                  py="0.5"
                  px="4"
                  bgColor={Colors.bgSpinnerLight}
                  borderRadius={10}
                >
                  <Text size={14} font="montserrat-medium" color={Colors.text}>
                    {item?.parking_name}
                  </Text>
                </Center>
              </Center>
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
            id="hotspotPoint"
            coordinate={{
              latitude: Number(item?.location?.[1]),
              longitude: Number(item?.location?.[0]),
            }}
            onPress={() => setHotspotId(item?.id as string)}
            children={
              <Center>
                <FastImage
                  source={{
                    uri: item?.images?.[0],
                    cache: FastImage.cacheControl.immutable,
                  }}
                  style={styles.imageStop}
                />
                <LocationIcon fill={Colors.green1000} width={46} height={46} />
                <Center
                  py="0.5"
                  px="4"
                  bgColor={Colors.bgSpinnerLight}
                  borderRadius={10}
                >
                  <Text size={14} font="montserrat-medium" color={Colors.text}>
                    {item?.hotspot_name}
                  </Text>
                </Center>
              </Center>
            }
          />
        ))}
        {stopId && (
          <StopBottomSheet
            t={t}
            onPress={() => {
              setStopId('')
              onPress()
            }}
            onPressSelectAtStartLocation={onPressSelectAtStartLocation}
            id={stopId}
            setStopId={setStopId}
          />
        )}
        {hotspotId && (
          <HotspotBottomSheet
            t={t}
            onPress={() => {
              setHotspotId('')
              onPress()
            }}
            id={hotspotId}
            setHotspotId={setHotspotId}
            onPressSelectAtStartLocation={onPressSelectAtStartLocation}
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
})
