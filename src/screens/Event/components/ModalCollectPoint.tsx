import React, {
  MutableRefObject,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  Alert,
  AppState,
  BackHandler,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import { Colors } from '../../../theme/Variables'
import {
  handleCheckOfOldDevice,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { Button, Text } from '../../../components'
import {
  BMXBikeIcon,
  CargoBikeIcon,
  CycleIcon,
  ElectricBikeIcon,
  FixieBikeIcon,
  FoldableBikeIcon,
  GravelBikeIcon,
  HikeIcon,
  InlineSkatingIcon,
  KickScooterIcon,
  MotorisedWheelChairIcon,
  MountainBikeIcon,
  PMAIcon,
  PMDIcon,
  PennyFarthingIcon,
  RecordIcon,
  RecumbentBikeIcon,
  RunningIcon,
  SkateboardIcon,
  TandemBikeIcon,
  TimeTrialBikeIcon,
  TrainBusIcon,
  UnicycleIcon,
  WalkIcon,
} from '../../../theme/svgs'
import { kmUnit, speedUnit } from '../../../ultis/unitUtils'
import { MobilityModeType } from '../../OneMap/components/SelectRouteBox'
import { useSelector } from 'react-redux'
import { accountSelector } from '../../../store/selector/AccountSelector'
import {
  getTimeRide,
  storeTimeRide,
  storeFormatTimeChallenge,
  getFormatTimeChallenge,
} from '../../../ultis/LocalStorageUtils'
import { ListJoyStopAround } from '../../OneMap/components/ListJoyStopAround'
import { StopListType } from '../../../services/modules/enjoy'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'
import BackgroundGeolocation from 'react-native-background-geolocation'
import { formatDayTime } from '../../../ultis/formatUtils'
import { ModalSpeedWarning } from '../../Ride/components/ModalSpeedWarning'
import { PauseTime, SpeedWarningForEachMode } from '../../../ultis/constantUtil'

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

export type ModalCollectPointProps = {
  t: Function
  detailModal: {
    speed: number
    distance: number
  }
  collectedPoint: number
  isRunningRef: MutableRefObject<boolean>
  onPressEndRide: () => void
  loading: boolean
  userMobilityMode: MobilityModeType
  saveProgressChallenges: ({
    distanceProgress,
    joy_point,
  }: {
    distanceProgress: number
    joy_point: number
  }) => void
  showReportSheet: boolean
  stopList: StopListType[]
  showModalServiceAhead: Boolean
  showModalServiceArrived: Boolean
  navigation: StackNavigationProp<RootStackParamList, 'CollectPoint', undefined>
}

type TimeEvent = {
  hours: number
  minutes: number
  seconds: number
}

type CountTimeProps = {
  isRunning: boolean
  timeSaveProcess: TimeEvent
}

const CountTime = memo(({ isRunning, timeSaveProcess }: CountTimeProps) => {
  const [seconds, setSeconds] = useState<number>(0)
  const secondsRef = useRef<number>(timeSaveProcess?.minutes ?? 0)
  const minutes = useRef<number>(0)
  const hours = useRef<number>(0)

  useEffect(() => {
    const handleAppStateChange = async (nextAppState: string) => {
      if (nextAppState === 'background') {
        await storeTimeRide(formatDayTime(new Date()))
        await storeFormatTimeChallenge(
          `${hours.current < 10 ? `0${hours.current}` : hours.current}:${
            minutes.current < 10 ? `0${minutes.current}` : minutes.current
          }:${
            secondsRef.current < 10
              ? `0${secondsRef.current}`
              : secondsRef.current
          }`
        )
      }
      if (nextAppState === 'active') {
        const timeStart = await getTimeRide()
        const timeEnd = new Date()
        const calcTime =
          (Number(timeEnd) - Number(new Date(timeStart as string))) / 1000
        setSeconds((prevSec) => {
          if (prevSec + calcTime > 59) {
            minutes.current =
              minutes.current + Math.floor((prevSec + calcTime) / 60)
            return (
              prevSec +
              Math.floor(calcTime) -
              60 * Math.floor((prevSec + Math.floor(calcTime)) / 60)
            )
          } else {
            return prevSec + Math.floor(calcTime)
          }
        })
        BackgroundGeolocation.changePace(true)
      }
    }
    ///
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    )

    return () => {
      subscription.remove()
    }
  }, [])

  useEffect(() => {
    if (timeSaveProcess?.seconds > seconds) {
      secondsRef.current = timeSaveProcess?.seconds
      setSeconds(timeSaveProcess?.seconds)
    }
    if (timeSaveProcess?.minutes > minutes.current) {
      minutes.current = timeSaveProcess.minutes
    }
    if (timeSaveProcess?.hours > hours.current) {
      hours.current = timeSaveProcess.hours
    }
  }, [timeSaveProcess])

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setSeconds((seconds) => {
          if (seconds === 59) {
            if (minutes.current === 59) {
              hours.current = hours.current + 1
              minutes.current = 0
            } else {
              minutes.current = minutes.current + 1
            }
            secondsRef.current = 0
            return 0
          } else {
            secondsRef.current = seconds + 1
            return seconds + 1
          }
        })
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [isRunning])

  return (
    <Text size={28} font="montserrat-medium" color={Colors.text}>
      {hours.current < 10 ? `0${hours.current}` : hours.current}:
      {minutes.current < 10 ? `0${minutes.current}` : minutes.current}:
      {secondsRef.current < 10 ? `0${secondsRef.current}` : secondsRef.current}
    </Text>
  )
})

export const ModalCollectPoint = ({
  t,
  detailModal,
  collectedPoint,
  isRunningRef,
  onPressEndRide,
  loading,
  userMobilityMode,
  showReportSheet,
  saveProgressChallenges,
  stopList,
  navigation,
  showModalServiceAhead,
  showModalServiceArrived,
}: ModalCollectPointProps) => {
  const [isRunning, setRunning] = useState<boolean>(false)
  const [start, setStart] = useState<boolean>(false)
  const account = useSelector(accountSelector)
  const [saveProcess, setSaveProcess] = useState<TimeEvent>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    userMobilityMode && handleStartStop()
  }, [userMobilityMode])

  const handleStartStop = useCallback(() => {
    isRunningRef.current = !isRunningRef.current
    setRunning(!isRunning)
    !start && setStart(true)
    BackgroundGeolocation.changePace(true)
  }, [isRunning, start])

  useEffect(() => {
    let count = 0
    const interval = setInterval(() => {
      if (start && isRunning && isRunningRef.current) {
        if (count === PauseTime) {
          clearInterval(interval)
          handleStartStop()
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
  }, [detailModal?.distance, isRunning, start])

  useEffect(() => {
    if (showReportSheet || account?.helpMe) {
      isRunning && handleStartStop()
    }
  }, [account?.helpMe, showReportSheet])

  useEffect(() => {
    const handleProgressEvent = async () => {
      const processTimeRaw = await getFormatTimeChallenge()
      if (processTimeRaw) {
        const splitTimeProgress = processTimeRaw?.split(':') //["hh", "mm", "ss"]
        setSaveProcess({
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
              await onPressEndRide()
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
    const appStateListener = AppState.addEventListener('change', (appState) => {
      if (appState === 'background') {
        saveProgressChallenges({
          distanceProgress: detailModal?.distance,
          joy_point: collectedPoint,
        })
      }
    })

    return () => {
      appStateListener.remove()
    }
  }, [collectedPoint, detailModal?.distance])

  const onShowStopList = useCallback(() => {
    handleStartStop()
    setRunning(false)
  }, [])

  return (
    <>
      {!isRunning && (
        <View
          style={[
            styles.stopLabel,
            { bottom: (handleCheckOfOldDevice() ? 255 : 240) * scaleH },
          ]}
        >
          <Text font="montserrat-bold" size={20} color={Colors.text} uppercase>
            {t('onemap.stopped')}
          </Text>
        </View>
      )}
      <View style={styles.container}>
        <View style={styles.modalStyle}>
          <View style={styles.space_2}>
            <View style={[styles.block, styles.space_1]}>
              <Text font="montserrat-medium" color={Colors.text}>
                {t('collectPoint.time')}
              </Text>
              <CountTime isRunning={isRunning} timeSaveProcess={saveProcess} />
            </View>
            <View style={styles.block}>
              <Text font="montserrat-medium" color={Colors.text}>
                {t('ride.speed')}
              </Text>
              <View style={styles.align_center}>
                <Text size={30} font="montserrat-medium" color={Colors.text}>
                  {Boolean(detailModal?.distance)
                    ? detailModal?.speed?.toFixed(2)
                    : 0}{' '}
                </Text>
                <Text font="montserrat-medium" color={Colors.text}>
                  {speedUnit.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.space_5}>
            {start && isRunning ? (
              <PropertiesType userMobilityMode={userMobilityMode} />
            ) : (
              <Button
                titleSize={14}
                colorTitle={Colors.warning}
                title={t('button.resume') as string}
                width={70 * scaleH}
                height={70 * scaleH}
                customContainer={styles.btnResume}
                onPress={handleStartStop}
              />
            )}
            {start && !isRunning ? (
              <Button
                titleSize={16}
                disabled={loading}
                colorTitle={Colors.white}
                title={t('button.finish') as string}
                width={70 * scaleH}
                height={70 * scaleH}
                customContainer={styles.btnFinish}
                onPress={onPressEndRide}
              />
            ) : (
              <TouchableOpacity onPress={handleStartStop}>
                <RecordIcon fill={Colors.yellowBottomBar} />
              </TouchableOpacity>
            )}
          </View>
          <View style={[styles.space_2, styles.flex_end]}>
            <View style={[styles.space_1, styles.block]}>
              <Text font="montserrat-medium" color={Colors.text}>
                {t('collectPoint.collected')}
              </Text>
              <Text size={30} font="montserrat-medium" color={Colors.text}>
                {collectedPoint}
              </Text>
            </View>
            <View style={styles.block}>
              <Text font="montserrat-medium" color={Colors.text}>
                {t('ride.distance')}
              </Text>
              <View style={styles.align_center}>
                <Text size={30} font="montserrat-medium" color={Colors.text}>
                  {detailModal?.distance?.toFixed(2)}{' '}
                </Text>
                <Text font="montserrat-medium" color={Colors.text}>
                  {kmUnit.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {showModalServiceAhead && (
        <ListJoyStopAround
          t={t}
          joyStopList={stopList}
          showModalServiceArrived={false}
          showModalServiceAhead={showModalServiceAhead}
          navigation={navigation}
          run={isRunning}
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
          run={isRunning}
          onShowStopList={onShowStopList}
        />
      )}

      {Number(detailModal?.speed.toFixed(0)) >=
        SpeedWarningForEachMode[userMobilityMode] && (
        <ModalSpeedWarning t={t} />
      )}
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    zIndex: 1,
  },
  modalStyle: {
    backgroundColor: Colors.modalRunBackground,
    width: width_screen,
    paddingVertical: 20 * scaleH,
    paddingHorizontal: 8 * scaleW,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  space_1: {
    gap: 4 * scaleH,
  },
  space_2: {
    gap: 8 * scaleH,
  },
  space_5: {
    gap: 20 * scaleH,
  },
  block: {
    backgroundColor: Colors.white,
    borderRadius: 16 * scaleH,
    paddingHorizontal: 12 * scaleW,
    paddingVertical: 8 * scaleH,
    width: 158 * scaleW,
  },
  align_center: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnResume: {
    backgroundColor: Colors.white,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  btnFinish: {
    backgroundColor: Colors.pink1000,
    borderRadius: 40,
  },
  flex_end: {
    alignItems: 'flex-end',
  },
  icon: {
    paddingBottom: 8 * scaleH,
  },
  stopLabel: {
    position: 'absolute',
    left: width_screen / 2 - (120 * scaleW) / 2 - 5,
    backgroundColor: Colors.yellowBottomBar,
    paddingHorizontal: 20 * scaleW,
    paddingVertical: 8 * scaleH,
  },
})
