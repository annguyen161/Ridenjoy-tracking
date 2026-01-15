import React from 'react'
import {
  IScrollViewProps,
  ScrollView as ScrollViewNativeBase,
} from 'native-base'
import { StyleSheet } from 'react-native'

const ScrollView = (props: IScrollViewProps) => {
  return (
    <ScrollViewNativeBase
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
      px="4"
      {...props}
    >
      {props.children}
    </ScrollViewNativeBase>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
})

export default ScrollView
