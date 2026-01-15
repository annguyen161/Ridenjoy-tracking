import { memo, useEffect } from 'react'
import { Marker } from 'react-native-maps'
import { Text } from '../../../components'
import { JoypointIcon } from '../../../theme/svgs'
import { Colors } from '../../../theme/Variables'
import { StyleSheet, View } from 'react-native'

type ListPointProps = {
  coordinatePointNotCollected: number[][]
  coordinatePointCollected: number[][]
  reRenderCoordinate: boolean
  setReRenderCoordinate: (value: boolean) => void
}

export const ListPoint = memo(
  ({
    coordinatePointNotCollected,
    coordinatePointCollected,
    reRenderCoordinate,
    setReRenderCoordinate,
  }: ListPointProps) => {
    useEffect(() => {
      reRenderCoordinate && setReRenderCoordinate(false)
    }, [reRenderCoordinate])

    return (
      <>
        {coordinatePointNotCollected?.map((item, index) => (
          <Marker
            key={`destinationPointNotCollected${index}`}
            coordinate={{ latitude: item?.[1], longitude: item?.[0] }}
            tracksViewChanges={false}
            // icon={require('../../../theme/assets/images/pointNotCollect.png')}
            // style={{ width: 30, height: 30 }}
          >
            <JoypointIcon
              fill={Colors.yellowBottomBar}
              fillOpacity={0.9}
              children={
                <View style={styles.center}>
                  <Text
                    size={20}
                    font="argon-medium"
                    color={Colors.white}
                    center
                  >
                    J
                  </Text>
                </View>
              }
            />
          </Marker>
        ))}
        {Boolean(coordinatePointCollected?.length) &&
          coordinatePointCollected?.map((item, index) => (
            <Marker
              key={`destinationPointCollected${index}`}
              coordinate={{ latitude: item?.[1], longitude: item?.[0] }}
              tracksViewChanges={false}
              // icon={require('../../../theme/assets/images/pointCollected.png')}
              // style={{ width: 30, height: 30 }}
            >
              <JoypointIcon
                fill={Colors.grayCollect}
                fillOpacity={0.9}
                children={
                  <View style={styles.center}>
                    <Text
                      size={20}
                      font="argon-medium"
                      color={Colors.white}
                      center
                    >
                      J
                    </Text>
                  </View>
                }
              />
            </Marker>
          ))}
      </>
    )
  }
)

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
})
