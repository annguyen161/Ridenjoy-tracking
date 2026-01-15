import React, { useEffect, useRef, useState } from 'react'
import { HStack, VStack } from 'native-base'
import { TouchableOpacity } from 'react-native'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

export type PopupLaunchProps = {
  t: Function
  userAround: number
  reportAround: number
  onPressMobilityMode: () => void
}

enum StatePopupLaunchType {
  user = 'user',
  report = 'report',
  mobilityMode = 'mobilityMode',
}

export const PopupLaunch = ({
  t,
  userAround,
  reportAround,
  onPressMobilityMode,
}: PopupLaunchProps) => {
  const count = useRef<number>(0)
  const [show, setShow] = useState<boolean>(false)
  const [state, setState] = useState<StatePopupLaunchType>(
    StatePopupLaunchType.user
  )

  useEffect(() => {
    setTimeout(() => setShow(true), 500)

    const interval = setInterval(() => {
      if (count.current === 2) {
        setState(StatePopupLaunchType.report)
        count.current = count.current + 1
      } else if (count.current > 3) {
        setState(StatePopupLaunchType.mobilityMode)
        // onPressMobilityMode()
      } else if (count.current !== 2) {
        count.current = count.current + 1
      }
    }, 500)

    return () => clearInterval(interval)
  }, [])

  return (
    show && (
      <HStack
        position="absolute"
        py="1"
        px="3"
        // borderRadius={6}
        bgColor={Colors.yellowBottomBar}
        bottom={120 * scaleH}
        right={135 * scaleW}
        left={135 * scaleW}
        alignItems="center"
        justifyContent="space-between"
      >
        {state === StatePopupLaunchType.mobilityMode ? (
          <TouchableOpacity
            onPress={onPressMobilityMode}
            style={{ flex: 1, alignItems: 'center' }}
          >
            <HStack alignItems="center" space="2">
              <Text font="montserrat-bold" color={Colors.text} center>
                {t('onemap.selectMobilityMode')}
              </Text>
            </HStack>
          </TouchableOpacity>
        ) : (
          <VStack w={'100%'}>
            <Text font="montserrat-bold" color={Colors.text} center>
              {state === StatePopupLaunchType.user
                ? t('onemap.wazersAround', { wazer: userAround || 0 })
                : t('onemap.reportsAround', { report: reportAround || 0 })}
            </Text>
            <Text font="montserrat-medium" color={Colors.text} center>
              {t('onemap.aroundYou')}
            </Text>
          </VStack>
        )}
      </HStack>
    )
  )
}
