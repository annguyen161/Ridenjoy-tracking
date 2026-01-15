import React, { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import MapView, { Marker, Polyline, UrlTile } from 'react-native-maps'
import { HStack, VStack } from 'native-base'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { height_screen, width_screen } from '../../ultis/Dimensions'
import { TripIcon, DestinationIcon } from '../../theme/svgs'
import { kmUnit } from '../../ultis/unitUtils'
import { linkMapOfOneMap } from '../../ultis/constantUtil'

const TripHistoryScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'TripHistory'>) => {
  const { t } = useTranslation()
  const mapRef = useRef<MapView | null>(null)

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.myRides"
        onPressBack={() => navigation.goBack()}
      />
      <MapView
        ref={mapRef}
        mapType="none"
        style={{
          height: height_screen - 105,
          width: width_screen,
          marginTop: 10,
        }}
        onMapReady={() =>
          mapRef.current?.fitToCoordinates(
            route?.params?.historyRoute?.coordinates?.map((item) => ({
              latitude: item?.[1],
              longitude: item?.[0],
            })),
            {
              edgePadding: {
                right: 20,
                bottom: 20,
                left: 20,
                top: 20,
              },
            }
          )
        }
      >
        <UrlTile urlTemplate={linkMapOfOneMap} maximumZ={20} minimumZ={12} />
        {Boolean(route?.params?.historyRoute?.coordinates) && (
          <Polyline
            coordinates={route?.params?.historyRoute?.coordinates?.map(
              (item) => ({ latitude: item?.[1], longitude: item?.[0] })
            )}
            strokeColor="#ff0000"
            strokeWidth={4}
            style={{ zIndex: 1000 }}
          />
        )}
        <Marker
          coordinate={{
            latitude: route?.params?.historyRoute?.coordinates?.[0]?.[1],
            longitude: route?.params?.historyRoute?.coordinates?.[0]?.[0],
          }}
          tracksViewChanges={false}
        />
        <Marker
          coordinate={{
            latitude:
              route?.params?.historyRoute?.coordinates?.[
                route?.params?.historyRoute?.coordinates?.length - 1
              ]?.[1],
            longitude:
              route?.params?.historyRoute?.coordinates?.[
                route?.params?.historyRoute?.coordinates?.length - 1
              ]?.[0],
          }}
          tracksViewChanges={false}
          children={<DestinationIcon width={32} height={32} />}
        />
      </MapView>
      <VStack
        position="absolute"
        bottom="0"
        bgColor="white"
        zIndex={10}
        w={width_screen}
        py="3"
      >
        <Text font="montserrat-medium" center color={Colors.text}>
          {route?.params?.historyRoute?.time_start?.split(' ')?.[0]}
        </Text>
        <HStack
          mt="4"
          px="10"
          justifyContent="space-between"
          alignItems="center"
        >
          <VStack space="2.5">
            <HStack alignItems="center" space="2">
              <TripIcon />
              <Text size={18} font="montserrat-bold" color={Colors.text}>
                {route?.params?.historyRoute?.distance}
              </Text>
            </HStack>
            <Text font="montserrat-medium" color={Colors.textDayTime}>
              {t('myRide.mileage')} ({kmUnit})
            </Text>
          </VStack>
          <VStack space="2.5">
            <Text
              size={18}
              font="montserrat-bold"
              color={Colors.text}
              style={{ height: 30, paddingTop: 5 }}
              center
            >
              {route?.params?.historyRoute?.time_start?.split(' ')?.[1]}
            </Text>
            <Text font="montserrat-medium" color={Colors.textDayTime}>
              {t('myRide.timeStart')}
            </Text>
          </VStack>
          <VStack space="2.5">
            <Text
              size={18}
              font="montserrat-bold"
              color={Colors.text}
              style={{ height: 30, paddingTop: 5 }}
              center
            >
              {route?.params?.historyRoute?.time_end?.split(' ')?.[1]}
            </Text>
            <Text font="montserrat-medium" color={Colors.textDayTime}>
              {t('myRide.timeEnd')}
            </Text>
          </VStack>
        </HStack>
      </VStack>
    </SafeAreaViewCustom>
  )
}

export default TripHistoryScreen
