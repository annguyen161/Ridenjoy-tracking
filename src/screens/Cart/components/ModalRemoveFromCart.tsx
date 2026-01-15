import React from 'react'
import { HStack } from 'native-base'
import { Button, ModalCustom, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type ModalRemoveFromCartProps = {
  t: Function
  onOk: () => void
  open: boolean
  onClose: () => void
}

export const ModalRemoveFromCart = ({
  open,
  onClose,
  t,
  onOk,
}: ModalRemoveFromCartProps) => {
  return (
    <ModalCustom open={open} onClose={onClose} py="0">
      <Text center font="montserrat-medium" color={Colors.text} marginTop={10}>
        {t('cart.confirmRemoveProduct')}
      </Text>
      <HStack justifyContent="space-between" mt="5">
        <Button
          colorTitle={Colors.textDayTime}
          title={t('button.cancel')}
          width={100 * scaleW}
          height={30 * scaleH}
          titleSize={16}
          uppercase={false}
          font="montserrat-medium"
          onPress={onClose}
        />
        <Button
          colorTitle={Colors.blue}
          title={t('button.remove')}
          width={100 * scaleW}
          height={30 * scaleH}
          titleSize={16}
          uppercase={false}
          font="montserrat-medium"
          onPress={onOk}
        />
      </HStack>
    </ModalCustom>
  )
}
