import { Platform } from 'react-native'
import BackgroundGeolocation from 'react-native-background-geolocation'

type GetReadyForBackgroundGeolocationProps = {
  distanceFilter?: number
  onSuccess?: () => void
}

export const HandleConfigBackgroundGeolocation = ({
  distanceFilter = 10,
  onSuccess,
}: GetReadyForBackgroundGeolocationProps) => {
  BackgroundGeolocation.ready(
    {
      // Geolocation Config
      desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
      distanceFilter: distanceFilter,
      locationAuthorizationRequest: 'WhenInUse',
      preventSuspend: true,
      geofenceModeHighAccuracy: true,
      // Activity Recognition
      stationaryRadius: 25,
      stopTimeout: 5,
      // Application config
      logLevel: BackgroundGeolocation.LOG_LEVEL_OFF,
      stopOnTerminate: false, // <-- Allow the background-service to continue tracking when app terminated.
      startOnBoot: true, // <-- Auto start tracking when device is powered-up.
      autoSync: false, // <-- Set true to sync each location to server as it arrives.
      desiredOdometerAccuracy: Platform.select({ android: 90, ios: 100 }),
    },
    (state) => {
      !state.enabled && BackgroundGeolocation.start()

      onSuccess?.()
    }
  )
}
