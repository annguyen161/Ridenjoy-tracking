import React, { ReactNode } from 'react'
import { Modal, ScrollView } from 'native-base'

export type ModalOtpProps = {
  open: boolean
  onClose: () => void
  children: ReactNode
  py?: string | number
  close?: boolean
  w?: number
  px?: string | number
}

const ModalCustom = ({
  open,
  onClose,
  children,
  py,
  px,
  close,
  w,
}: ModalOtpProps) => {
  return (
    <Modal isOpen={open} onClose={onClose} closeOnOverlayClick={false}>
      <Modal.Content
        px={px || '2.5'}
        py={py || '5'}
        borderRadius="3xl"
        w={w}
        bgColor="white"
      >
        {close && <Modal.CloseButton />}
        <Modal.Body px={px} bgColor="white">
          <ScrollView>{children}</ScrollView>
        </Modal.Body>
      </Modal.Content>
    </Modal>
  )
}

export default ModalCustom
