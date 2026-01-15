import React from 'react'
import { Center, HStack } from 'native-base'
import { Button, ModalCustom, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type ModalPermissionNotificationProps = {
  t: Function
  onAccept: () => void
  open: boolean
  onClose: () => void
}

export const ModalPermissionNotification = ({
  open,
  onClose,
  t,
  onAccept,
}: ModalPermissionNotificationProps) => {
  return (
    <ModalCustom open={open} onClose={onClose} py="0">
      <Center>
        <Text size={22} font="montserrat-bold" color={Colors.text}>
          {t('ride.permissionRequired')}
        </Text>
        <Text
          center
          size={14}
          font="montserrat-medium"
          color={Colors.text}
          marginTop={16}
        >
          {t('intro.descriptionSlide4')}
        </Text>
      </Center>
      <HStack justifyContent="space-between" mt="10">
        <Button
          colorTitle={Colors.textDayTime}
          title={t('profile.cancel').toLowerCase()}
          width={100 * scaleW}
          height={30 * scaleH}
          titleSize={18}
          uppercase={false}
          font="montserrat-medium"
          onPress={onClose}
        />
        <Button
          colorTitle={Colors.blue}
          title={t('ride.settings')}
          width={100 * scaleW}
          height={30 * scaleH}
          titleSize={18}
          uppercase={false}
          font="montserrat-medium"
          onPress={onAccept}
        />
      </HStack>
    </ModalCustom>
  )
}
