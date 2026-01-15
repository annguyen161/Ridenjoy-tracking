import React from 'react'
import { Center, VStack, Actionsheet, HStack } from 'native-base'
import { Platform, TouchableOpacity } from 'react-native'
import { scaleW, width_screen } from '../../../ultis/Dimensions'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { CameraProfileIcon, GalleryProfileIcon } from '../../../theme/svgs'

export type OptionCameraSheetProps = {
  optionCamera: boolean
  setOptionCamera: (value: boolean) => void
  handleCamera: () => void
  chooseFile: () => void
  title: string
  t: Function
}

export const OptionCameraSheet = ({
  optionCamera,
  setOptionCamera,
  handleCamera,
  chooseFile,
  title,
  t,
}: OptionCameraSheetProps) => {
  return (
    <Actionsheet
      isOpen={optionCamera}
      onClose={() => {
        setOptionCamera(false)
      }}
    >
      <Actionsheet.Content>
        <VStack space="5">
          <Center>
            <Text size={20} font="montserrat-bold" color={Colors.text}>
              {title}
            </Text>
          </Center>
          <HStack justifyContent="space-between" width={width_screen} px="12">
            <TouchableOpacity
              onPress={handleCamera}
              style={{
                borderWidth: 2,
                borderColor: Colors.grey800,
                borderRadius: 1000,
              }}
            >
              <CameraProfileIcon />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={chooseFile}
              style={{
                borderWidth: 2,
                borderColor: Colors.grey800,
                borderRadius: 1000,
              }}
            >
              <GalleryProfileIcon />
            </TouchableOpacity>
          </HStack>
          <Center mb="5">
            <Button
              colorTitle={Colors.white}
              title={t('button.cancel')}
              width={width_screen - 40}
              onPress={() => setOptionCamera(false)}
              customContainer={{
                backgroundColor: Colors.green1000,
                borderRadius: 28 * scaleW,
              }}
            />
          </Center>
        </VStack>
      </Actionsheet.Content>
    </Actionsheet>
  )
}
