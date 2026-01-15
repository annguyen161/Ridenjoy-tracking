import {
  Platform,
  SafeAreaView as SafeAreaViewRN,
  StatusBar,
  ViewStyle,
} from 'react-native'
import React, { ReactNode } from 'react'

export type SafeAreaViewProps = {
  children: ReactNode
  styleView?: ViewStyle
}

const SafeAreaViewCustom = ({ children, styleView }: SafeAreaViewProps) => {
  return (
    <SafeAreaViewRN
      style={[
        {
          paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
          flex: 1,
        },
        styleView,
      ]}
    >
      {children}
    </SafeAreaViewRN>
  )
}

export default SafeAreaViewCustom
