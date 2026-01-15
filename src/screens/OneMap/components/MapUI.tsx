import React, { ReactNode, memo, useEffect, useState } from 'react'
import MapView, {
  LatLng,
  Marker,
  Polyline,
  Region,
  UrlTile,
} from 'react-native-maps'
import { Box } from 'native-base'
import { StopListType } from '../../../services/modules/enjoy'
import { height_screen, width_screen } from '../../../ultis/Dimensions'
import { linkMapOfOneMap } from '../../../ultis/constantUtil'
import {
  BikeParkingType,
  POIListType,
  POIName,
  POIType,
  RouteLineOneMapType,
  ZoomLevelType,
} from '../../../../@types/type'
import { ApiRoutes } from '../../../services/config'
import { showToastError } from '../../../ultis/toastUtil'
import { BikeParkingOnMap } from '../../../theme/svgs/poi/BikeParkingOnMap'
import { BikeShopOnMap } from '../../../theme/svgs/poi/BikeShopOnMap'
import { Colors } from '../../../theme/Variables'
import { ANDOnMap } from '../../../theme/svgs/poi/ANDOnMap'
import { ShelterOnMap } from '../../../theme/svgs/poi/ShelterOnMap'
import { ToiletOnMap } from '../../../theme/svgs/poi/ToiletOnMap'
import { BikeRentalOnMap } from '../../../theme/svgs/poi/BikeRentalOnMap'
import { BikeTrailsOnMap } from '../../../theme/svgs/poi/BikeTrailsOnMap'
import { VendingMachinesOnMap } from '../../../theme/svgs/poi/VendingMachinesOnMap'
import { WaterFountainsOnMap } from '../../../theme/svgs/poi/WaterFountainsOnMap'
import { BikeServicingOnMap } from '../../../theme/svgs/poi/BikeServicingOnMap'
import { PoiBottomSheet } from './PoiBottomSheet'
import ShowersOnMap from '../../../theme/svgs/poi/ShowersOnMap'
import BikeKioskOnMap from '../../../theme/svgs/poi/BikeKioskOnMap'
import PetrolStationsOnMap from '../../../theme/svgs/poi/PetrolStationsOnMap'
import PdogOneMap from '../../../theme/svgs/poi/ParkOnMap'

type MapUIProps = {
  mapRef: React.MutableRefObject<MapView | null>
  showSearch: boolean
  itemFeaturedShop: StopListType | undefined
  userLocation: LatLng
  markerPoint: number[][]
  routeLine: RouteLineOneMapType[]
  selectRouteLine: RouteLineOneMapType | null
  dataPOI: POIListType | undefined
  selectPOI: POIName
  children: ReactNode
  t: Function
  renderIcon: ReactNode
  zoomLevel: React.MutableRefObject<ZoomLevelType>
  onPress: () => void
  // routePassed: [number, number][]
  setMarkerPoint: (value: [number, number][]) => void
}

type ContentInMapProps = {
  markerPoint: number[][]
  selectPOI: POIName
  dataPOI: POIListType | undefined
  setPoiId: (value: string) => void
  bikeParkingList: BikeParkingType[]
  routeLine: RouteLineOneMapType[]
  selectRouteLine: RouteLineOneMapType | null
}

export enum ServiceListType {
  AEDs = 'AEDs',
  water_coolers = 'water_coolers',
  'A_E' = 'A_E',
  shelters = 'shelters',
  showers = 'showers',
  toilets = 'toilets',
  bike_parking = 'bike_parking',
  bike_shop = 'bike_shop',
  bike_kiosk = 'bike_kiosk',
  bike_rental = 'bike_rental',
  bike_trails = 'bike_trails',
  vending_machine = 'vending_machine',
  petrol_stations = 'petrol_stations',
  dog_parks = 'dog_parks',
}

export const IconPoiOnMap: Record<string, JSX.Element> = {
  water_coolers: <WaterFountainsOnMap />,
  A_E: <ANDOnMap />,
  shelters: <ShelterOnMap />,
  showers: <ShowersOnMap />,
  toilets: <ToiletOnMap />,
  bike_parking: <BikeParkingOnMap />,
  bike_shop: <BikeShopOnMap />,
  bike_kiosk: <BikeKioskOnMap />,
  bike_rental: <BikeRentalOnMap />,
  bike_trails: <BikeTrailsOnMap />,
  vending_machine: <VendingMachinesOnMap />,
  petrol_stations: <PetrolStationsOnMap />,
  dog_parks: <PdogOneMap />,
}

const ContentInMap = memo(
  ({
    markerPoint,
    selectPOI,
    dataPOI,
    setPoiId,
    bikeParkingList,
    routeLine,
  }: ContentInMapProps) => {
    return (
      <>
        <UrlTile urlTemplate={linkMapOfOneMap} maximumZ={20} minimumZ={12} />
        {Boolean(markerPoint?.length) &&
          markerPoint?.map((item, index) => (
            <Marker
              key={index}
              coordinate={{ latitude: item?.[1], longitude: item?.[0] }}
              tracksViewChanges={false}
            />
          ))}
        {Boolean(routeLine?.[0]?.routeGeometry?.length) && (
          <Polyline
            coordinates={routeLine?.[0]?.routeGeometry as LatLng[]}
            strokeColor={Colors.lineMap}
            strokeWidth={8}
            style={{ zIndex: 1000 }}
          />
        )}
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
      </>
    )
  }
)

export const MapUI = ({
  mapRef,
  showSearch,
  itemFeaturedShop,
  userLocation,
  markerPoint,
  routeLine,
  selectRouteLine,
  dataPOI,
  selectPOI,
  children,
  t,
  renderIcon,
  zoomLevel,
  onPress,
  // routePassed,
  setMarkerPoint,
}: MapUIProps) => {
  const [bikeParkingList, setBikeParkingList] = useState<BikeParkingType[]>([])
  const [showIcon, setShowIcon] = useState<boolean>(true)
  const [poiId, setPoiId] = useState<string>('')

  const handleGetBikeParkingList = async () => {
    try {
      const requestBikeParking = await fetch(
        ApiRoutes.BIKE_PARKING(userLocation?.latitude, userLocation?.longitude),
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

  const handleGetZoom = (e?: Region) => {
    zoomLevel.current = {
      longitudeDelta: e?.longitudeDelta ?? 0,
      latitudeDelta: e?.latitudeDelta ?? 0,
    }
    let calZoom = Math.round(
      Math.log(360 / Number(e?.longitudeDelta)) / Math.LN2
    ) // calculate zoom level from longitudeDelta
    setShowIcon((calZoom || 16) > 15)
  }

  return (
    <MapView
      ref={mapRef}
      mapType="none"
      style={{ flex: 1, display: showSearch ? 'none' : 'flex' }}
      initialRegion={{
        latitude: itemFeaturedShop
          ? Number(itemFeaturedShop?.location?.[1])
          : userLocation?.latitude,
        longitude: itemFeaturedShop
          ? Number(itemFeaturedShop?.location?.[0])
          : userLocation?.longitude,
        latitudeDelta: 0.0063,
        longitudeDelta: (0.0063 * width_screen) / height_screen,
      }}
      onRegionChange={handleGetZoom}
    >
      <ContentInMap
        bikeParkingList={bikeParkingList}
        dataPOI={dataPOI}
        markerPoint={markerPoint}
        selectPOI={selectPOI}
        setPoiId={setPoiId}
        routeLine={routeLine}
        selectRouteLine={selectRouteLine}
      />
      {showIcon && renderIcon}
      {children}
      {poiId && (
        <PoiBottomSheet
          t={t}
          onPress={(location: [number, number]) => {
            setPoiId('')
            setMarkerPoint([location])
            onPress()
          }}
          id={poiId}
          setPoiId={setPoiId}
        />
      )}
    </MapView>
  )
}
