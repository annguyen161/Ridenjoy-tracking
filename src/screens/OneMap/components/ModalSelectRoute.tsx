import React from 'react'
import { Center, HStack, VStack } from 'native-base'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { width_screen } from '../../../ultis/Dimensions'
import { RouteLineOneMapType } from '../../../../@types/type'

type ModalSelectRouteProps = {
  t: Function
  onPress: () => void
  routeLine: RouteLineOneMapType[]
}

export const ModalSelectRoute = ({
  t,
  routeLine,
  onPress,
}: ModalSelectRouteProps) => {
  return (
    <Center position="absolute" bottom="0" zIndex="1">
      <HStack
        bgColor="white"
        shadow="5"
        w={width_screen}
        py="5"
        px="2.5"
        borderTopLeftRadius={12}
        borderTopRightRadius={12}
        justifyContent="space-between"
        alignItems="center"
      >
        <VStack space="1">
          {Number(routeLine?.length) > 0 &&
            routeLine?.map((item, index) => (
              <HStack key={index} space="2.5" alignItems="center">
                <Text font="montserrat-medium" size={22} color={Colors.text}>
                  {`${t('ride.option')} ${index + 1}:`}
                </Text>
                <Text size={22} color={Colors.text}>
                  {t('ride.mins', {
                    mins: Number(item?.routeSummary?.total_time / 60).toFixed(
                      1
                    ),
                  })}
                </Text>
                <Text size={22} color={Colors.textGray}>
                  (
                  {t('ride.km', {
                    distance: (
                      item?.routeSummary?.total_distance / 1000
                    ).toFixed(2),
                  })}
                  )
                </Text>
              </HStack>
            ))}
        </VStack>
        <Button
          colorTitle={Colors.white}
          title={t('button.go') as string}
          width={80}
          height={80}
          customContainer={{
            backgroundColor: Colors.green1000,
            borderRadius: 40,
          }}
          onPress={onPress}
        />
      </HStack>
    </Center>
  )
}
