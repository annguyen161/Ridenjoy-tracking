import React, { memo } from 'react'
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native'
import { ScrollView, Text } from '../../../components'
import { POI } from '../../../ultis/Array'
import { Colors } from '../../../theme/Variables'
import { POIName } from '../../../../@types/type'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

type FilterPOIProps = {
  selectPOI: POIName
  setSelectPOI: (value: POIName | string) => void
}

export const FilterPOI = memo(({ selectPOI, setSelectPOI }: FilterPOIProps) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
      px="2.5"
      position={'absolute'}
      top={Platform.OS === 'ios' ? 50 * scaleH : 40 * scaleH}
    >
      {POI.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={{
            paddingVertical: 10,
            paddingHorizontal: 15,
            marginRight: index === POI.length - 1 ? 20 : 0,
            backgroundColor:
              Colors[item.type === selectPOI ? 'textGrey' : 'white'],
            borderRadius: 30,
            shadowColor: Colors.text,
            elevation: 5,
            shadowOffset: { width: -2, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
          }}
          onPress={() => setSelectPOI(item.type === selectPOI ? '' : item.type)}
        >
          <View style={styles.hstack}>
            {item?.icon && <item.icon stroke={Colors.text} />}
            <Text color={Colors.text}>{item?.title}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
})

const styles = StyleSheet.create({
  hstack: {
    flexDirection: 'row',
    gap: 8 * scaleW,
    alignItems: 'center',
  },
})
