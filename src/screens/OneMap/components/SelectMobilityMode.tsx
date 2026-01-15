import React, { useMemo, useState, memo } from 'react'
import { Center, HStack } from 'native-base'
import { Platform, TouchableOpacity, View } from 'react-native'
import BottomSheet from '@gorhom/bottom-sheet'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import {
  BMXBikeIcon,
  CargoBikeIcon,
  Check,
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
  RecumbentBikeIcon,
  RunningIcon,
  SkateboardIcon,
  TandemBikeIcon,
  TimeTrialBikeIcon,
  TrainBusIcon,
  UnicycleIcon,
  WalkIcon,
} from '../../../theme/svgs'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { MobilityModeType } from './SelectRouteBox'
import { FlatList } from 'react-native-gesture-handler'

type SelectMobilityModeProps = {
  t: Function
  onChooseMode: (value: MobilityModeType) => void
  onClose: () => void
}

export const mobilityMode = [
  {
    id: 'walk',
    title: 'Walk',
    type: 'walk',
  },
  {
    id: 'hike',
    title: 'Hike',
    type: 'walk',
  },
  {
    id: 'run',
    title: 'Running',
    type: 'run',
  },
  {
    id: 'cycle',
    title: 'Cycle',
    type: 'cycle',
  },
  {
    id: 'foldable_bike',
    title: 'Foldable Bike',
    type: 'cycle',
  },
  {
    id: 'mountain_bike',
    title: 'Mountain Bike',
    type: 'cycle',
  },
  {
    id: 'gravel_bike',
    title: 'Gravel Bike',
    type: 'cycle',
  },
  {
    id: 'time_trial_bike',
    title: 'Time Trial/Triathlon Bike',
    type: 'cycle',
  },
  {
    id: 'fixie_bike',
    title: 'Fixie Bike',
    type: 'cycle',
  },
  {
    id: 'bmx_bike',
    title: 'BMX Bike',
    type: 'cycle',
  },
  {
    id: 'cargo_bike',
    title: 'Cargo Bike',
    type: 'cycle',
  },
  {
    id: 'recumbent_bike',
    title: 'Recumbent Bike',
    type: 'cycle',
  },
  {
    id: 'tandem_bike',
    title: 'Tandem Bike',
    type: 'cycle',
  },
  {
    id: 'unicycle',
    title: 'Unicycle',
    type: 'cycle',
  },
  {
    id: 'penny_farthing',
    title: 'PennyFarthing',
    type: 'cycle',
  },
  {
    id: 'skateboard',
    title: 'Skateboard',
    type: 'cycle',
  },
  {
    id: 'inline_skating',
    title: 'Inline Skating',
    type: 'cycle',
  },
  {
    id: 'kick_scooter',
    title: 'Kick Scooter',
    type: 'cycle',
  },
  {
    id: 'pmd',
    title: 'PMD',
    type: 'cycle',
  },
  {
    id: 'electric_bike',
    title: 'PAB (Electric bike)',
    type: 'cycle',
  },
  {
    id: 'pma',
    title: 'PMA',
    type: 'cycle',
  },
  {
    id: 'motorised_wheelchair',
    title: 'Motorised Wheelchair',
    type: 'cycle',
  },
  {
    id: 'train_bus',
    title: 'Train/Bus',
    type: 'cycle',
  },
]

const Item = memo(
  ({
    item,
    check,
    disabled,
  }: {
    item: (typeof mobilityMode)[0]
    check: boolean
    disabled: boolean
  }) => {
    const opacity = disabled ? 0.5 : 1
    return (
      <HStack
        py="2"
        width={width_screen}
        alignItems="center"
        justifyContent="space-between"
        paddingRight={10 * scaleW}
        opacity={opacity}
      >
        <HStack alignItems="center">
          {
            {
              walk: <WalkIcon width={70 * scaleW} height={50 * scaleH} />,
              hike: <HikeIcon width={70 * scaleW} height={40 * scaleH} />,
              run: <RunningIcon width={70 * scaleW} height={50 * scaleH} />,
              cycle: <CycleIcon width={70 * scaleW} height={40 * scaleH} />,
              foldable_bike: (
                <FoldableBikeIcon width={70 * scaleW} height={40 * scaleH} />
              ),
              mountain_bike: (
                <MountainBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              gravel_bike: (
                <GravelBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              time_trial_bike: (
                <TimeTrialBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              fixie_bike: (
                <FixieBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              bmx_bike: (
                <BMXBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              cargo_bike: (
                <CargoBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              recumbent_bike: (
                <RecumbentBikeIcon width={70 * scaleW} height={40 * scaleH} />
              ),
              tandem_bike: (
                <TandemBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 18"
                />
              ),
              unicycle: (
                <UnicycleIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              penny_farthing: (
                <PennyFarthingIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 20"
                />
              ),
              skateboard: (
                <SkateboardIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 -8 40 18"
                />
              ),
              inline_skating: (
                <InlineSkatingIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              kick_scooter: (
                <KickScooterIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              pmd: (
                <PMDIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 26"
                />
              ),
              electric_bike: (
                <ElectricBikeIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              pma: (
                <PMAIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              motorised_wheelchair: (
                <MotorisedWheelChairIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 24"
                />
              ),
              train_bus: (
                <TrainBusIcon
                  width={70 * scaleW}
                  height={40 * scaleH}
                  viewBox="-8 0 40 28"
                />
              ),
            }[item.id]
          }
          <Text
            font="montserrat-medium"
            color={Colors[check ? 'green700' : 'text']}
            style={{ opacity }}
          >
            {item?.title}
          </Text>
        </HStack>
        {check && <Check />}
      </HStack>
    )
  }
)

const renderItem = ({
  item,
  index,
  setSelectModeId,
  selectModeId,
}: {
  item: (typeof mobilityMode)[0]
  index: number
  setSelectModeId: (value: number) => void
  selectModeId: number
}) => {
  return (
    <TouchableOpacity
      disabled={
        selectModeId === index || item?.id === MobilityModeType.TrainBus
      }
      onPress={() => setSelectModeId(index)}
    >
      <Item
        item={item}
        check={selectModeId === index}
        disabled={item?.id === MobilityModeType.TrainBus}
      />
    </TouchableOpacity>
  )
}

export const SelectMobilityMode = ({
  t,
  onChooseMode,
  onClose,
}: SelectMobilityModeProps) => {
  const [selectModeId, setSelectModeId] = useState<number>(0)
  const snapPoints = useMemo(() => ['80%'], [])

  return (
    <BottomSheet
      snapPoints={snapPoints}
      style={{ padding: 0 }}
      enablePanDownToClose
      onClose={onClose}
    >
      <FlatList
        data={mobilityMode}
        renderItem={({ item, index }) =>
          renderItem({ item, index, setSelectModeId, selectModeId })
        }
        initialNumToRender={12}
      />
      <Center
        pt={10 * scaleH}
        pb={Platform.OS === 'ios' ? 25 * scaleH : 15 * scaleH}
      >
        <TouchableOpacity
          style={{
            width: 70 * scaleH,
            height: 70 * scaleH,
            borderRadius: 35 * scaleH,
            backgroundColor: Colors.green1000,
            justifyContent: 'center',
          }}
          onPress={() =>
            onChooseMode(mobilityMode?.[selectModeId]?.id as MobilityModeType)
          }
        >
          <Text font="montserrat-bold" color={Colors.white} uppercase center>
            {t('myRide.start')}
          </Text>
        </TouchableOpacity>
      </Center>
    </BottomSheet>
  )
}
