import { memo } from 'react'
import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import {
  handleCheckOfOldDevice,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { SearchIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'

type FilterPOIProps = {
  condition: boolean
  onPressSearch: () => void
  POI: {
    title: string
    type: string
    icon: (props: any) => JSX.Element
  }[]
  selectPOI: string
  setSelectPOI: (value: string) => void
}

export const FilterPOI = memo(
  ({
    condition,
    onPressSearch,
    POI,
    setSelectPOI,
    selectPOI,
  }: FilterPOIProps) => {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.containerScrollview}
        style={[
          styles.scrollview,
          {
            top:
              (Platform.OS === 'ios'
                ? handleCheckOfOldDevice()
                  ? 30
                  : 50
                : 48) * scaleH,
            marginTop: 10,
          },
        ]}
      >
        {condition && (
          <TouchableOpacity style={styles.searchBtn} onPress={onPressSearch}>
            <SearchIcon width={34} height={34} fill={Colors.text} />
          </TouchableOpacity>
        )}
        {POI.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.poi,
              {
                marginRight: index === POI.length - 1 ? 20 : 0,
                backgroundColor:
                  Colors[item.type === selectPOI ? 'textGray' : 'white'],
              },
            ]}
            onPress={() =>
              setSelectPOI(item.type === selectPOI ? '' : item.type)
            }
          >
            <View style={styles.hstack}>
              {item?.icon && <item.icon stroke={Colors.text} />}
              <Text color={Colors.text}>{item?.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    )
  }
)

const styles = StyleSheet.create({
  containerScrollview: {
    gap: 8,
    paddingBottom: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scrollview: {
    paddingHorizontal: 10 * scaleW,
    position: 'absolute',
    width: width_screen,
    zIndex: 100,
  },
  searchBtn: {
    borderRadius: 24,
    padding: 7,
    backgroundColor: 'white',
    shadowColor: Colors.text,
    elevation: 5,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  poi: {
    justifyContent: 'center',
    height: 46 * scaleH,
    paddingHorizontal: 15,
    borderRadius: 30,
    borderColor: '#000',
    shadowColor: Colors.text,
    elevation: 5,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  hstack: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
})
