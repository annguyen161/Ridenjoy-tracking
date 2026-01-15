import React, { memo } from 'react'
import { LatLng } from 'react-native-maps'
import { Platform, StyleSheet, View } from 'react-native'
import {
  ListReportType,
  useGetWeatherQuery,
} from '../../../services/modules/ride'
import { BannerReport } from '../../Ride/components/BannerReport'
import Text from '../../../components/Text/Text'
import { Colors } from '../../../theme/Variables'
import { CloudyIcon } from '../../../theme/svgs'
import { scaleH } from '../../../ultis/Dimensions'

type ResourceContainerProps = {
  showModalRun: boolean
  t: Function
  showReportRef: {
    data: ListReportType | null
    showBannerReport: boolean
    id: string[]
  }
  location: LatLng
  collectPoint?: boolean
}

export const ResourceContainer = memo(
  ({
    showModalRun,
    t,
    showReportRef,
    location,
    collectPoint,
  }: ResourceContainerProps) => {
    const { data: dataWeather } = useGetWeatherQuery(location)

    return (
      <>
        <View
          style={[
            styles.container,
            {
              top:
                (collectPoint ? (Platform.OS === 'ios' ? 170 : 160) : 105) *
                scaleH,
            },
          ]}
        >
          <Text font="montserrat-medium" color={Colors.text}>
            {dataWeather?.current?.temperature_2m
              ? `${dataWeather?.current?.temperature_2m.toFixed(0)}${
                  dataWeather?.current_units?.temperature_2m
                }`
              : '25°C'}
          </Text>
          <CloudyIcon />
        </View>
        {showReportRef.showBannerReport && showModalRun && (
          <BannerReport
            t={t}
            reportData={showReportRef.data as ListReportType}
            onClose={() =>
              setTimeout(() => {
                showReportRef.showBannerReport = false
              }, 10000)
            }
          />
        )}
      </>
    )
  }
)

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
    backgroundColor: 'rgba(255,255,255,.69)',
    padding: 8,
    borderRadius: 20,
    position: 'absolute',
    left: 10,
    marginTop: 20 * scaleH,
  },
})
