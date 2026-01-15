import React, { memo, useEffect, useState } from 'react'
import { LatLng, Marker, UrlTile } from 'react-native-maps'
import { Box } from 'native-base'
import { linkMapOfOneMap } from '../../../ultis/constantUtil'
import {
  BikeParkingType,
  POIListType,
  POIName,
  POIType,
  ZoomLevelType,
} from '../../../../@types/type'
import { IconPoiOnMap, ServiceListType } from '../../OneMap/components/MapUI'
import { ApiRoutes } from '../../../services/config'
import { showToastError } from '../../../ultis/toastUtil'
import { Colors } from '../../../theme/Variables'
import { BikeParkingOnMap } from '../../../theme/svgs/poi/BikeParkingOnMap'
import { PoiBottomSheet } from '../../OneMap/components/PoiBottomSheet'

type MapUICollectPointProps = {
  selectPOI: POIName
  dataPOI: POIListType | undefined
  t: Function
  userLocation: LatLng
  zoomLevel: React.MutableRefObject<ZoomLevelType>
  onPressPoi: () => void
}

export const MapUICollectPoint = memo(
  ({
    selectPOI,
    dataPOI,
    t,
    userLocation,
    onPressPoi,
  }: MapUICollectPointProps) => {
    const [bikeParkingList, setBikeParkingList] = useState<BikeParkingType[]>(
      []
    )
    const [poiId, setPoiId] = useState<string>('')

    const handleGetBikeParkingList = async () => {
      try {
        const requestBikeParking = await fetch(
          ApiRoutes.BIKE_PARKING(
            userLocation?.latitude,
            userLocation?.longitude
          ),
          {
            headers: {
              accept: 'application/json',
              accountKey: process.env.ACCOUNT_KEY as string,
            },
          }
        )
        const bikeParkingResult = await requestBikeParking.json()
        Boolean(bikeParkingResult?.value?.length) &&
          setBikeParkingList(bikeParkingResult?.value)
      } catch {
        showToastError({
          title: t('toast.failed'),
          message: t('error.errorBikeParking'),
        })
      }
    }

    useEffect(() => {
      handleGetBikeParkingList()
    }, [])

    return (
      <>
        <UrlTile urlTemplate={linkMapOfOneMap} maximumZ={20} minimumZ={12} />
        {Boolean(selectPOI) &&
          dataPOI?.[selectPOI]?.map((item: POIType, index: number) => (
            <Marker
              key={index}
              coordinate={{
                latitude: item?.latitude,
                longitude: item?.longitude,
              }}
              tracksViewChanges={false}
              onPress={() => setPoiId(item?.id)}
              children={
                IconPoiOnMap[item?.type] && (
                  <Box
                    borderRadius="full"
                    borderColor={Colors.red600}
                    h="12"
                    w="12"
                    alignItems="center"
                    justifyContent="center"
                    borderWidth="2px"
                  >
                    {IconPoiOnMap[item?.type]}
                  </Box>
                )
              }
            />
          ))}
        {selectPOI === ServiceListType.bike_parking &&
          bikeParkingList?.map((item, index) => (
            <Marker
              key={index}
              coordinate={{
                latitude: item?.Latitude,
                longitude: item?.Longitude,
              }}
              tracksViewChanges={false}
              children={<BikeParkingOnMap />}
            />
          ))}
        {poiId && (
          <PoiBottomSheet
            t={t}
            onPress={() => {
              setPoiId('')
              onPressPoi()
            }}
            id={poiId}
            setPoiId={setPoiId}
          />
        )}
      </>
    )
  }
)
