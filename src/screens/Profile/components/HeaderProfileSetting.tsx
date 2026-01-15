import { Platform, TouchableOpacity } from 'react-native'
import React from 'react'
import { Box, HStack } from 'native-base'
import { GoBack } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Button, Text } from '../../../components'
import {
  handleCheckOfOldDevice,
  scaleH,
  scaleW,
} from '../../../ultis/Dimensions'

export type HeaderProfileSettingProps = {
  t: Function
  onPressBack: () => void
  onPressSave?: () => void
  hideButton?: boolean | undefined
  fill?: string | undefined
  titleColor?: string | undefined
  title: string
  borderBottomWidth?: number
}

export const HeaderProfileSetting = ({
  t,
  onPressBack,
  onPressSave,
  hideButton,
  fill,
  titleColor,
  title,
  borderBottomWidth,
}: HeaderProfileSettingProps) => {
  return (
    <HStack
      justifyContent="space-between"
      alignItems="center"
      px="5"
      pb="5"
      pt={Platform.OS === 'ios' && !handleCheckOfOldDevice() ? 3 : 7}
      borderBottomWidth={borderBottomWidth}
      borderColor={Colors.grey800}
    >
      <TouchableOpacity
        onPress={onPressBack}
        style={{
          paddingVertical: 8,
        }}
      >
        <GoBack fill={fill} />
      </TouchableOpacity>
      <Text
        size={24}
        font="montserrat-bold"
        color={titleColor || Colors.text}
        style={{ paddingLeft: 35 }}
      >
        {t(title)}
      </Text>
      {hideButton ? (
        <Box w={74 * scaleW} />
      ) : (
        <Button
          titleSize={14}
          colorTitle={Colors.white}
          title={t('button.save')}
          customContainer={{
            backgroundColor: Colors.green1000,
            width: 70 * scaleW,
            height: 36 * scaleH,
            marginTop: 0.5,
          }}
          onPress={onPressSave}
        />
      )}
    </HStack>
  )
}
