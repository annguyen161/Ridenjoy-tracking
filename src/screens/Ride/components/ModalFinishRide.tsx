import React, { useRef, useState } from 'react'
import { TouchableOpacity, ActivityIndicator } from 'react-native'
import { Center, HStack, Box } from 'native-base'
import MapView, { LatLng, Marker, Polyline, UrlTile } from 'react-native-maps'
import ViewShot from 'react-native-view-shot'
import { ModalCustom, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { SaveDistanceType } from '../../../../@types/type'
import { scaleH, width_screen } from '../../../ultis/Dimensions'
import {
  FinishRideIcon,
  JoyPointSuccessIcon,
  ShareRideIcon,
  DestinationIcon,
} from '../../../theme/svgs'
import { linkMapOfOneMap } from '../../../ultis/constantUtil'

export type ModalFinishRideProps = {
  open: boolean
  onClose: () => void
  t: Function
  data: { avgSpeed: number } & Partial<SaveDistanceType>
  onShare: (uri: string) => void
}

export const handleTotalTime = (timeStart: any, timeEnd: any) => {
  const newTimeEnd = new Date(timeEnd)
  const newTimeStart = new Date(timeStart)

  const totalMinutes = Math.floor(
    (Number(newTimeEnd) - Number(newTimeStart)) / (1000 * 60)
  )

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return `${hours}h ${minutes}m`
}

export const ModalFinishRide = ({
  open,
  onClose,
  t,
  data,
  onShare,
}: ModalFinishRideProps) => {
  const convertDataOnemap = data?.coordinates?.map((item) => ({
    latitude: item?.[1],
    longitude: item[0],
  }))
  const ref = useRef<ViewShot | null>(null)
  const [isSnapingShot, setIsSnapingShot] = useState<boolean>(false)
  const mapRef = useRef<MapView | null>(null)

  const handleSnap = async () => {
    // ios work

    setIsSnapingShot(true)
    ref.current?.capture().then((uri: string) => {
      onShare(uri)
      setIsSnapingShot(false)
    })
  }

  return (
    <ModalCustom
      open={open}
      onClose={onClose}
      py="0"
      w={width_screen - 20}
      px="0"
      close
    >
      {isSnapingShot && (
        <Box
          position={'absolute'}
          zIndex={200}
          width={100}
          height={100}
          backgroundColor="#b1b1b1"
          top={width_screen / 2}
          left={'35%'}
          alignItems={'center'}
          justifyContent={'center'}
          // borderRadius={20}
        >
          <ActivityIndicator size={'large'} color="#fff" />
        </Box>
      )}
      <Text
        size={22}
        font="montserrat-bold"
        color={Colors.text}
        center
        marginBottom={15}
      >
        {t('collectPoint.wellDone')}
      </Text>
      <ViewShot
        ref={ref}
        options={{ fileName: 'shareImage', format: 'jpg', quality: 0.9 }}
      >
        <MapView
          ref={mapRef}
          mapType="none"
          style={{ width: '100%', height: 235 * scaleH }}
          scrollEnabled={false}
          onMapReady={() =>
            mapRef.current?.fitToCoordinates(convertDataOnemap, {
              edgePadding: {
                right: 20,
                bottom: 30,
                left: 20,
                top: 30,
              },
            })
          }
        >
          <UrlTile urlTemplate={linkMapOfOneMap} maximumZ={20} minimumZ={12} />
          {Boolean(Number(data?.coordinates?.length) > 1) && (
            <>
              <Polyline
                coordinates={convertDataOnemap as LatLng[]}
                strokeColor="#ff0000"
                strokeWidth={4}
                style={{ zIndex: 1000 }}
              />
              {/* <Marker
                coordinate={{
                  latitude: data?.coordinates?.[0]?.[1] as number,
                  longitude: data?.coordinates?.[0]?.[0] as number,
                }}
                tracksViewChanges={false}
                style={{ zIndex: 1000 }}
              />
              <Marker
                coordinate={{
                  latitude: data?.coordinates?.[
                    data?.coordinates?.length - 1
                  ]?.[1] as number,
                  longitude: data?.coordinates?.[
                    data?.coordinates?.length - 1
                  ]?.[0] as number,
                }}
                tracksViewChanges={false}
                children={
                  <Center>
                    <DestinationIcon width={36} height={36} />
                  </Center>
                }
              /> */}
            </>
          )}
        </MapView>
      </ViewShot>
      <HStack
        justifyContent="space-between"
        px="1"
        py="2"
        bgColor="white"
        shadow={3}
        zIndex={100}
      >
        <Center>
          <Text size={32} font="montserrat-bold" color={Colors.text}>
            {handleTotalTime(data?.time_start, data?.time)}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.totalTime')}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.symbolTime')}
          </Text>
        </Center>
        <Center>
          <Text size={32} font="montserrat-bold" color={Colors.text}>
            {data?.distance?.toFixed(2)}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.totalDistance')}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.symbolDistance')}
          </Text>
        </Center>
        <Center>
          <Text size={32} font="montserrat-bold" color={Colors.text}>
            {data?.avgSpeed > 0 ? (data?.avgSpeed).toFixed(2) : 0}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.avgSpeed')}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('ride.symbolSpeed')}
          </Text>
        </Center>
        <Center>
          <Text size={32} font="montserrat-bold" color={Colors.text}>
            {(Math.floor(Number(data?.distance)) * 0.17).toFixed(2)}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('onemap.GHGAvoided')}
            {'*'}
          </Text>
          <Text size={10} font="montserrat-bold" color={Colors.text}>
            {t('onemap.symbolCo2')}
          </Text>
        </Center>
      </HStack>
      <Center pt="3" bgColor="white">
        <Center>
          <JoyPointSuccessIcon width={123 * scaleH} height={112 * scaleH} />
          <FinishRideIcon
            style={{ position: 'absolute' }}
            width={83 * scaleH}
            height={93 * scaleH}
          />
        </Center>
        <Text size={14} font="montserrat-bold" color={Colors.text} center>
          {t('ride.descriptionModalFinishRide', { coin: data?.point })}
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: Colors.yellow1000,
            width: 60,
            height: 60,
            borderRadius: 30,
            marginTop: 10,
          }}
          onPress={handleSnap}
        >
          <Center height="100%">
            <ShareRideIcon />
            <Text
              size={14}
              font="montserrat-bold"
              color={Colors.text}
              uppercase
            >
              {t('home.share')}
            </Text>
          </Center>
        </TouchableOpacity>
      </Center>
    </ModalCustom>
  )
}
