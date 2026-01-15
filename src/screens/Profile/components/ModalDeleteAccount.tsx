import { Center, HStack } from 'native-base'
import ModalCustom from '../../../components/Modal/ModalCustom'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type ModalDeleteAccountProps = {
  t: Function
  onOk: () => void
  open: boolean
  onClose: () => void
}
export const ModalDeleteAccount = ({
  open,
  onClose,
  t,
  onOk,
}: ModalDeleteAccountProps) => {
  return (
    <ModalCustom open={open} onClose={onClose} py="0">
      <Center>
        <Text size={22} font="montserrat-bold" color={Colors.text}>
          {t('profile.deleteAccount')}
        </Text>
        <Text
          center
          size={14}
          font="montserrat-medium"
          color={Colors.text}
          marginTop={16}
        >
          {t('profile.desDeleteAccount')}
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
          title={t('button.ok').toLowerCase()}
          width={100 * scaleW}
          height={30 * scaleH}
          titleSize={18}
          uppercase={false}
          font="montserrat-medium"
          onPress={onOk}
        />
      </HStack>
    </ModalCustom>
  )
}
