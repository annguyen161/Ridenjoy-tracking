import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

interface ButtonProps {
  onPress: () => void
  textStyle?: any
  buttonStyle?: any
  title: string
}

const ModalButton: React.FC<ButtonProps> = ({
  onPress,
  textStyle,
  buttonStyle,
  title,
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={buttonStyle}>
      <Text style={textStyle}>{title}</Text>
    </TouchableOpacity>
  )
}

export default ModalButton
