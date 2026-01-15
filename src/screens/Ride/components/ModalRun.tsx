import React, { memo, useCallback, useEffect, useRef, useState } from 'react'
import { Center, HStack, VStack } from 'native-base'
import {
  Alert,
  AppState,
  BackHandler,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import { Button, Text } from '../../../components'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import { kgUnit, kmUnit, speedUnit } from '../../../ultis/unitUtils'
import {
  RecordIcon,
  CycleIcon,
  WalkIcon,
  RunningIcon,
  HikeIcon,
  FoldableBikeIcon,
  MountainBikeIcon,
  GravelBikeIcon,
  TimeTrialBikeIcon,
  FixieBikeIcon,
  BMXBikeIcon,
  CargoBikeIcon,
  RecumbentBikeIcon,
  TandemBikeIcon,
  UnicycleIcon,
  PennyFarthingIcon,
  SkateboardIcon,
  InlineSkatingIcon,
  KickScooterIcon,
  PMDIcon,
  ElectricBikeIcon,
  PMAIcon,
  MotorisedWheelChairIcon,
  TrainBusIcon,
} from '../../../theme/svgs'
import { POIName } from '../../../../@types/type'
import { ModalSos } from './ModalSos'
import {
  getFormatTimeRide,
  getTimeRide,
  storeFormatTimeRide,
  storeTimeRide,
} from '../../../ultis/LocalStorageUtils'
import { formatDayTime } from '../../../ultis/formatUtils'
import { ListJoyStopAround } from '../../OneMap/components/ListJoyStopAround'
import { StopListType } from '../../../services/modules/enjoy'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'
import BackgroundGeolocation from 'react-native-background-geolocation'
import { PauseTime, SpeedWarningForEachMode } from '../../../ultis/constantUtil'
import { MobilityModeType } from '../../OneMap/components/SelectRouteBox'
import { ModalSpeedWarning } from './ModalSpeedWarning'

export type ModalRunProps = {
  t: Function
  onPressGo: () => void
  distance: number
  showModalSos: boolean
  onCloseSos: () => void
  soundSos: any
  speed: number
  onPressEnd: () => void
  loading: boolean
  mobilityMode: MobilityModeType
  showReportSheet: boolean
  selectPOI: POIName | string
  saveRideProcess: ({ distanceProgress }: { distanceProgress: number }) => void
  stopList: StopListType[]
  showModalServiceAhead: Boolean
  showModalServiceArrived: Boolean
  navigation: StackNavigationProp<RootStackParamList, 'OneMapRide', undefined>
}

type TimeRideProcessType = {
  seconds: number
  minutes: number
  hours: number
}

type CountTimeProps = {
  isRunning: boolean
  timeRideProcess: TimeRideProcessType
  runAppInBackground: React.MutableRefObject<boolean>
}

const PropertiesType = memo(
  ({ userMobilityMode }: { userMobilityMode: string }) => {
    return (
      <View style={styles.icon}>
        {
          {
            walk: <WalkIcon width={60 * scaleW} height={45 * scaleH} />,
            hike: <HikeIcon width={60 * scaleW} height={45 * scaleH} />,
            run: <RunningIcon width={60 * scaleW} height={45 * scaleH} />,
            cycle: <CycleIcon width={58 * scaleW} height={45 * scaleH} />,
            foldable_bike: (
              <FoldableBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            mountain_bike: (
              <MountainBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            gravel_bike: (
              <GravelBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            time_trial_bike: (
              <TimeTrialBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            fixie_bike: (
              <FixieBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            bmx_bike: <BMXBikeIcon width={60 * scaleW} height={45 * scaleH} />,
            cargo_bike: (
              <CargoBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            recumbent_bike: (
              <RecumbentBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            tandem_bike: (
              <TandemBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            unicycle: <UnicycleIcon width={60 * scaleW} height={45 * scaleH} />,
            penny_farthing: (
              <PennyFarthingIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            skateboard: (
              <SkateboardIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            inline_skating: (
              <InlineSkatingIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            kick_scooter: (
              <KickScooterIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            pmd: <PMDIcon width={60 * scaleW} height={45 * scaleH} />,
            electric_bike: (
              <ElectricBikeIcon width={60 * scaleW} height={45 * scaleH} />
            ),
            pma: <PMAIcon width={60 * scaleW} height={45 * scaleH} />,
            motorised_wheelchair: (
              <MotorisedWheelChairIcon
                width={60 * scaleW}
                height={45 * scaleH}
              />
            ),
            train_bus: (
              <TrainBusIcon width={60 * scaleW} height={45 * scaleH} />
            ),
          }[userMobilityMode as string]
        }
      </View>
    )
  }
)

const CountTime = memo(
  ({ isRunning, timeRideProcess, runAppInBackground }: CountTimeProps) => {
    const [seconds, setSeconds] = useState(0)
    const [hours, setHours] = useState(0)
    const secondsRef = useRef<number>(0)
    const minutes = useRef<number>(0)

    useEffect(() => {
      const interval = setInterval(() => {
        if (isRunning && !runAppInBackground.current) {
          setSeconds((seconds) => {
            if (seconds === 59) {
              if (minutes.current === 59) {
                setHours((hours) => hours + 1)
                minutes.current = 0
              } else {
                minutes.current += 1
              }
              return 0
            } else {
              return seconds + 1
            }
          })
        } else {
          clearInterval(interval)
        }
      }, 1000)

      return () => {
        clearInterval(interval)
      }
    }, [isRunning, runAppInBackground.current])

    useEffect(() => {
      let prevState: string = ''
      const appStateListener = AppState.addEventListener(
        'change',
        async (appState) => {
          if (appState === 'background' && isRunning) {
            runAppInBackground.current = true
            prevState = 'background'
            await storeTimeRide(formatDayTime(new Date()))
            await storeFormatTimeRide(
              `${hours < 10 ? `0${hours}` : hours}:${
                minutes.current < 10 ? `0${minutes.current}` : minutes.current
              }:${
                secondsRef.current < 10
                  ? `0${secondsRef.current}`
                  : secondsRef.current
              }`
            )
          }
          if (
            appState === 'active' &&
            isRunning &&
            prevState === 'background'
          ) {
            const timeStart = await getTimeRide()
            const timeEnd = new Date()
            const calcTime =
              (Number(timeEnd) - Number(new Date(timeStart as string))) / 1000
            setSeconds((prevSec) => {
              const totalSeconds = prevSec + Math.floor(calcTime)
              if (totalSeconds >= 3600) {
                setHours(
                  (prevHours) => prevHours + Math.floor(totalSeconds / 3600)
                )
                minutes.current += Math.floor((totalSeconds % 3600) / 60)
                return totalSeconds % 60
              } else if (totalSeconds >= 60) {
                minutes.current += Math.floor(totalSeconds / 60)
                return totalSeconds % 60
              } else {
                return totalSeconds
              }
            })
            runAppInBackground.current = false
            prevState = ''
            BackgroundGeolocation.changePace(true)
          }
        }
      )
      return () => {
        appStateListener?.remove()
      }
    }, [])

    useEffect(() => {
      if (timeRideProcess?.seconds > seconds)
        setSeconds(timeRideProcess?.seconds)
      if (timeRideProcess?.minutes > minutes.current) {
        minutes.current = timeRideProcess?.minutes
      }
    }, [timeRideProcess])

    return (
      <Text size={26} font="montserrat-medium" color={Colors.text}>
        {hours < 10 ? `0${hours}` : hours}:
        {minutes.current < 10 ? `0${minutes.current}` : minutes.current}:
        {seconds < 10 ? `0${seconds}` : seconds}
      </Text>
    )
  }
)

export const ModalRun = memo(
  ({
    t,
    onPressGo,
    distance,
    showModalSos,
    onCloseSos,
    soundSos,
    speed,
    onPressEnd,
    loading,
    mobilityMode,
    showReportSheet,
    selectPOI,
    saveRideProcess,
    stopList,
    navigation,
    showModalServiceAhead,
    showModalServiceArrived,
  }: ModalRunProps) => {
    const [run, setRun] = useState<boolean>(true)
    const [timeRideProcess, setTimeRideProcess] = useState<TimeRideProcessType>(
      { seconds: 0, minutes: 0, hours: 0 }
    )
    const runAppInBackground = useRef<boolean>(false)

    useEffect(() => {
      onPressGo()
      const handleProgressEvent = async () => {
        const time = await getFormatTimeRide()
        if (time) {
          const splitTimeProgress = time?.split(':') //["mm", "ss"]
          setTimeRideProcess({
            hours: Number(splitTimeProgress?.[0]),
            minutes: Number(splitTimeProgress?.[1]),
            seconds: Number(splitTimeProgress?.[2]),
          })
        }
      }

      handleProgressEvent()

      const backAction = () => {
        Alert.alert(
          t('home.youHaveIncompleteRide'),
          t('home.wouldYouLikeToContinueOrEnd'),
          [
            {
              text: t('home.end'),
              onPress: async () => {
                await onPressEnd()
              },
              style: 'cancel',
            },
            { text: t('home.continue') },
          ]
        )
        return true
      }
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      )

      return () => {
        backHandler.remove()
      }
    }, [])

    useEffect(() => {
      let count = 0
      const interval = setInterval(() => {
        if (run) {
          if (count === PauseTime) {
            clearInterval(interval)
            onPressGo()
            setRun(false)
          } else {
            count += 1
          }
        } else {
          clearInterval(interval)
        }
      }, 1000)

      return () => {
        clearInterval(interval)
      }
    }, [distance, run])

    useEffect(() => {
      const appStateListener = AppState.addEventListener(
        'change',
        (appState) => {
          if (appState === 'background' && run) {
          } else if (appState === 'background') {
            saveRideProcess({
              distanceProgress: distance,
            })
          }
        }
      )

      return () => {
        appStateListener.remove()
      }
    }, [distance])

    useEffect(() => {
      if (Boolean(selectPOI) && run) {
        onPressGo()
        setRun(false)
      }
    }, [selectPOI])

    useEffect(() => {
      if (showModalSos || (showReportSheet && run)) {
        onPressGo()
        setRun(false)
      }
    }, [showModalSos, showReportSheet])

    const onShowStopList = useCallback(() => {
      onPressGo()
      setRun(false)
    }, [])

    return (
      <>
        {!run && (
          <Center
            position="absolute"
            bottom={245 * scaleH}
            left={width_screen / 2 - (120 * scaleW) / 2 - 20 * scaleW}
            bgColor={Colors.red800}
            py="4"
            px="6"
            shadow={3}
          >
            <Text
              font="montserrat-bold"
              size={26}
              color={Colors.white}
              uppercase
              center
            >
              {t('onemap.stopped')}
            </Text>
          </Center>
        )}
        <Center position="absolute" bottom="0" zIndex={1000}>
          <HStack
            bgColor={Colors.modalRunBackground}
            shadow="5"
            w={width_screen}
            px="4"
            py="7"
            justifyContent="space-between"
            alignItems="flex-end"
          >
            <VStack space="1.5">
              <VStack
                space="1"
                bgColor="white"
                py="2"
                px="3"
                borderRadius={15}
                w={145 * scaleW}
              >
                <Text font="montserrat-medium" color={Colors.text}>
                  {t('collectPoint.time')}
                </Text>
                <CountTime
                  isRunning={run}
                  timeRideProcess={timeRideProcess}
                  runAppInBackground={runAppInBackground}
                />
              </VStack>
              <VStack bgColor="white" py="2" px="3" borderRadius={15}>
                <Text font="montserrat-medium" color={Colors.text}>
                  {t('ride.speed')}
                </Text>
                <HStack alignItems="center">
                  <Text size={26} font="montserrat-medium" color={Colors.text}>
                    {Boolean(distance) && speed > 0 ? speed.toFixed(2) : 0}{' '}
                  </Text>
                  <Text font="montserrat-medium" color={Colors.text}>
                    {speedUnit.toUpperCase()}
                  </Text>
                </HStack>
              </VStack>
            </VStack>
            <VStack space="4">
              {run && !showModalSos ? (
                <PropertiesType userMobilityMode={mobilityMode} />
              ) : (
                <Button
                  titleSize={14}
                  colorTitle={Colors.black}
                  title={t('button.resume') as string}
                  width={68 * scaleH}
                  height={68 * scaleH}
                  customContainer={styles.buttonResume}
                  onPress={() => {
                    onPressGo()
                    setRun(true)
                    if (runAppInBackground.current) {
                      runAppInBackground.current = !runAppInBackground.current
                      BackgroundGeolocation.changePace(true)
                    }
                  }}
                />
              )}
              {run ? (
                <TouchableOpacity
                  onPress={() => {
                    setRun(false)
                    onPressGo()
                  }}
                >
                  <RecordIcon fill={Colors.yellowBottomBar} />
                </TouchableOpacity>
              ) : (
                <Button
                  titleSize={16}
                  disabled={loading}
                  colorTitle={Colors.white}
                  title={t('button.finish') as string}
                  width={68 * scaleH}
                  height={68 * scaleH}
                  customContainer={{
                    backgroundColor: Colors.pink1000,
                    borderRadius: 34 * scaleH,
                  }}
                  onPress={() => onPressEnd()}
                />
              )}
            </VStack>
            <VStack space="1.5" alignItems="flex-end">
              <VStack
                space="1"
                px="3"
                w={140 * scaleW}
                bgColor="white"
                py="2"
                borderRadius={15}
              >
                <Text size={15} font="montserrat-medium" color={Colors.text}>
                  {t('onemap.GHGAvoided')}
                  {'*'}
                </Text>
                <HStack alignItems="center">
                  <Text size={26} font="montserrat-medium" color={Colors.text}>
                    {(Math.floor(distance) * 0.17).toFixed(2)}{' '}
                  </Text>
                  <Text font="montserrat-medium" color={Colors.text}>
                    {kgUnit.toUpperCase()}
                  </Text>
                </HStack>
              </VStack>
              {/* )} */}
              <VStack
                bgColor="white"
                py="2"
                px="3"
                borderRadius={15}
                w={140 * scaleW}
              >
                <Text font="montserrat-medium" color={Colors.text}>
                  {t('ride.distance')}
                </Text>
                <HStack alignItems="center">
                  <Text size={26} font="montserrat-medium" color={Colors.text}>
                    {distance.toFixed(2)}{' '}
                  </Text>
                  <Text font="montserrat-medium" color={Colors.text}>
                    {kmUnit.toUpperCase()}
                  </Text>
                </HStack>
              </VStack>
            </VStack>
          </HStack>
        </Center>
        {showModalSos && (
          <ModalSos
            open={showModalSos}
            onClose={() => {
              onCloseSos()
              setRun(false)
            }}
            onPauseSound={() => soundSos?.current?.pause()}
          />
        )}
        {showModalServiceAhead && (
          <ListJoyStopAround
            t={t}
            joyStopList={stopList}
            showModalServiceAhead={showModalServiceAhead}
            showModalServiceArrived={false}
            navigation={navigation}
            run={run}
            onShowStopList={onShowStopList}
          />
        )}
        {showModalServiceArrived && (
          <ListJoyStopAround
            t={t}
            joyStopList={stopList}
            showModalServiceAhead={false}
            showModalServiceArrived={showModalServiceArrived}
            navigation={navigation}
            run={run}
            onShowStopList={onShowStopList}
          />
        )}
        {Number(speed.toFixed(0)) >= SpeedWarningForEachMode[mobilityMode] && (
          <ModalSpeedWarning t={t} />
        )}
      </>
    )
  }
)

const styles = StyleSheet.create({
  icon: {
    paddingBottom: 8 * scaleH,
  },
  buttonResume: {
    backgroundColor: Colors.white,
    borderRadius: 34 * scaleH,
    borderWidth: 1,
    borderColor: Colors.black,
  },
})
