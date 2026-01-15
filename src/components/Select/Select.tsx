import React from 'react'
import { Select, Text, VStack, View } from 'native-base'
import { Colors } from '../../theme/Variables'
import { DropDown } from '../../theme/svgs/DropDown'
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
  RecumbentBikeIcon,
  RunningIcon,
  SkateboardIcon,
  TandemBikeIcon,
  TimeTrialBikeIcon,
  TrainBusIcon,
  UnicycleIcon,
  WalkIcon,
} from '../../theme/svgs'
import { StyleSheet } from 'react-native'

export type SelectProps = {
  data: { id: number; name: string; value: string | number }[]
  placeholder?: string
  setValue: (value: string | number) => void
  value: string | number
  error?: string
  setError: (value: string) => void
  t: Function
  leftIcon?: JSX.Element
  customMode?: boolean
}

const SelectCustom = ({
  data,
  placeholder,
  value,
  setValue,
  error,
  setError,
  t,
  customMode,
}: SelectProps) => {
  const handleChangeSelect = (e: string) => {
    setError('')
    setValue(e)
  }

  const getIconByName = (name: string | number, customMode?: boolean) =>
    ({
      walk: (
        <WalkIcon
          height={24}
          width={28}
          style={customMode && styles.iconCustom}
        />
      ),
      hike: (
        <HikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      run: (
        <RunningIcon
          height={24}
          width={28}
          style={customMode && styles.iconCustom}
        />
      ),
      cycle: (
        <CycleIcon
          height={24}
          width={28}
          style={customMode && styles.iconCustom}
        />
      ),
      foldable_bike: (
        <FoldableBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      mountain_bike: (
        <MountainBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      gravel_bike: (
        <GravelBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      time_trial_bike: (
        <TimeTrialBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      fixie_bike: (
        <FixieBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      bmx_bike: (
        <BMXBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      cargo_bike: (
        <CargoBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      recumbent_bike: (
        <RecumbentBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      tandem_bike: (
        <TandemBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      unicycle: (
        <UnicycleIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      penny_farthing: (
        <PennyFarthingIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      skateboard: (
        <SkateboardIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      inline_skating: (
        <InlineSkatingIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      kick_scooter: (
        <KickScooterIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      pmd: (
        <PMDIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      electric_bike: (
        <ElectricBikeIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      pma: (
        <PMAIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      motorised_wheelchair: (
        <MotorisedWheelChairIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
      train_bus: (
        <TrainBusIcon
          width={24}
          height={28}
          style={customMode && styles.iconCustom}
        />
      ),
    }[name])

  return (
    <>
      <VStack
        bgColor="white"
        shadow="3"
        borderRadius={7}
        borderWidth={1}
        style={[
          styles.selectContainer,
          customMode && styles.selectContainerCustomMode,
        ]}
      >
        {customMode && getIconByName(value, customMode)}
        <Select
          placeholder={t(placeholder)}
          borderWidth="0"
          borderRadius="lg"
          py="3"
          px="5"
          fontFamily="Montserrat-Medium"
          fontSize={14}
          accessibilityLabel={'Select'}
          onValueChange={(res) => handleChangeSelect(res)}
          isDisabled={!data?.length}
          selectedValue={String(value)}
          dropdownIcon={
            <View paddingRight={5}>
              <DropDown />
            </View>
          }
        >
          {data?.map((item) => (
            <Select.Item
              key={item?.id}
              label={item?.name}
              value={item?.value ? String(item?.value) : String(item?.id)}
              leftIcon={getIconByName(item?.value)}
            />
          ))}
        </Select>
      </VStack>
      {error && (
        <Text color="red.600" fontSize="xs" ml="2" mt="1">
          {t(error as string)}
        </Text>
      )}
    </>
  )
}

export default SelectCustom

const styles = StyleSheet.create({
  selectContainer: {
    borderColor: Colors.border,
    shadowColor: '#fff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
  },
  selectContainerCustomMode: {
    justifyContent: 'center',
    paddingLeft: 30,
  },
  iconCustom: {
    position: 'absolute',
    left: 15,
  },
})
