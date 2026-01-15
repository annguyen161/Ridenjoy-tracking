import React from 'react'
import { HStack, VStack } from 'native-base'
import { Modal } from 'native-base'
import { useTranslation } from 'react-i18next'
import { Text } from '../../../components'
import { SosIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Button } from '../../../components'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { callPhone } from '../../../ultis/CallUtils'
import { sosCall } from '../../../ultis/constantUtil'

export type ModalSosProps = {
  open: boolean
  onClose: () => void
  onPauseSound: () => void
}

export const ModalSos = ({ open, onClose, onPauseSound }: ModalSosProps) => {
  const { t } = useTranslation()

  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      closeOnOverlayClick={false}
      size="lg"
    >
      <Modal.Content py="5" borderRadius={0}>
        <Modal.Body>
          <VStack width="full" space="7" alignItems="center">
            <Text size={30} color={Colors.red1000} font="montserrat-bold">
              {t('myRide.sosSendOut')}
            </Text>
            <SosIcon />
            <HStack justifyContent="space-between" width="full" space="4">
              <VStack flex={1} space="3" mx="2">
                <Text
                  color={Colors.grey1000}
                  center
                  style={{ height: 70 * scaleH }}
                >
                  {t('myRide.descriptionCall')}
                </Text>
                <Button
                  colorTitle={Colors.white}
                  title={t('myRide.call')}
                  height={42}
                  customContainer={{
                    backgroundColor: Colors.red1000,
                    borderRadius: 28 * scaleW,
                  }}
                  onPress={() => {
                    callPhone(sosCall)
                    onPauseSound()
                  }}
                />
              </VStack>
              <VStack flex={1} space="3" mx="2">
                <Text
                  color={Colors.grey1000}
                  center
                  style={{ height: 70 * scaleH }}
                >
                  {t('myRide.descriptionCancel')}
                </Text>
                <Button
                  colorTitle={Colors.white}
                  title={t('myRide.cancel')}
                  height={42}
                  customContainer={{
                    backgroundColor: Colors.yellowButton,
                    borderRadius: 28 * scaleW,
                  }}
                  onPress={onClose}
                  isPressOne
                />
              </VStack>
            </HStack>
          </VStack>
        </Modal.Body>
      </Modal.Content>
    </Modal>
  )
}
