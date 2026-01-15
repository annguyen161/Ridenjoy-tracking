import React, { useEffect, useState } from 'react'
import { Box, HStack, Image, Input, VStack, Center } from 'native-base'
import { Button, SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { useTranslation } from 'react-i18next'
import { Colors } from '../../theme/Variables'
import { scaleH, scaleW } from '../../ultis/Dimensions'
import {
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native'
import { RootStackScreenProps } from '../../../@types/navigation'
import { CircleUncheck } from '../../theme/svgs/CircleUncheck'
import { CircleCheck } from '../../theme/svgs/CircleCheck'
import { showToastInfo } from '../../ultis/toastUtil'
import { formatNumber } from '../../ultis/formatUtils'
import {
  ListNearbyPeopleType,
  useListNearbyPeopleQuery,
} from '../../services/modules/moment'

const TagPeopleScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'TagPeople'>) => {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState<string>('')
  const [listPeopleCheck, setListPeopleCheck] = useState<ListNearbyPeopleType>(
    route?.params?.people || []
  )
  const { data: listNearbyPeople, isLoading } = useListNearbyPeopleQuery()
  const [filterData, setFilteredData] = useState<
    ListNearbyPeopleType | undefined
  >(route?.params?.people || [])

  const handleSearch = () => {
    const filtered = listNearbyPeople?.content?.filter((item) =>
      item?.username
        ?.toLowerCase()
        ?.includes(searchValue?.trim()?.toLowerCase())
    )
    if (searchValue?.trim() === '') {
      return setFilteredData(listNearbyPeople?.content)
    }
    setFilteredData(filtered)
  }

  useEffect(() => {
    if (!isLoading && listNearbyPeople?.content) {
      setFilteredData(listNearbyPeople?.content)
    }
  }, [isLoading])

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <SafeAreaViewCustom>
        <VStack space="5" pt="5" px="2.5" pb="2.5">
          <HStack justifyContent="space-between" alignItems="center">
            <Box width={80 * scaleW}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text size={14} font="montserrat-bold" color={Colors.text}>
                  {t('button.cancel').toUpperCase()}
                </Text>
              </TouchableOpacity>
            </Box>
            <Text size={18} font="montserrat-bold" color={Colors.text}>
              @
            </Text>
            <Button
              colorTitle={Colors.text}
              title={t('button.ok')}
              customContainer={{
                backgroundColor: Colors.yellow1000,
                borderRadius: 20 * scaleW,
              }}
              width={80 * scaleW}
              height={40 * scaleH}
              titleSize={16}
              onPress={() => {
                route?.params?.setPeople?.(listPeopleCheck)
                navigation.goBack()
              }}
            />
          </HStack>
        </VStack>
        <Box mb="2">
          <Input
            bgColor="white"
            borderWidth={0}
            placeholder={t('shareJoy.searchPeople')}
            textAlign="center"
            fontFamily="Montserrat-Medium"
            fontSize={18}
            value={searchValue}
            onChangeText={setSearchValue}
            onBlur={handleSearch}
          />
        </Box>
        {isLoading ? (
          <Center flex={1}>
            <ActivityIndicator size="large" />
          </Center>
        ) : (
          <Box backgroundColor="white" flex={1}>
            <Box h="20" px="4" mt="2">
              <HStack justifyContent="space-between">
                {listPeopleCheck?.map((item, index) => (
                  <VStack
                    space="1"
                    alignItems="center"
                    width={68 * scaleH}
                    key={index}
                  >
                    <Box
                      borderWidth="2px"
                      rounded="full"
                      p="2px"
                      borderColor={Colors.yellow1000}
                    >
                      <Image
                        source={{
                          uri: item?.profile_image,
                        }}
                        h={62 * scaleH}
                        w={62 * scaleH}
                        rounded="full"
                        alt="people check"
                      />
                    </Box>
                    <Text
                      size={10}
                      color={Colors.text}
                      font="montserrat-medium"
                      center
                      numberOfLines={1}
                    >
                      {item?.username}
                    </Text>
                  </VStack>
                ))}
                {Array.from({ length: 5 - listPeopleCheck?.length }).map(
                  (item) => (
                    <Box width={68 * scaleH} />
                  )
                )}
              </HStack>
            </Box>
            <Box
              height="1px"
              width="full"
              backgroundColor={Colors.text}
              my="2"
            />
            <Text font="medium" color={Colors.text} marginLeft={16 * scaleW}>
              {t('shareJoy.peopleNearby')}
            </Text>

            <ScrollView>
              <VStack space="2" flex={1} mt="4">
                {filterData?.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => {
                      const newList = listPeopleCheck?.filter(
                        (checkItem) => checkItem?.id !== item?.id
                      )
                      if (newList?.length === listPeopleCheck?.length) {
                        if (listPeopleCheck?.length === 5) {
                          showToastInfo({
                            message: t('shareJoy.maxPeople'),
                          })
                        } else {
                          setListPeopleCheck([...listPeopleCheck, item])
                        }
                      } else {
                        setListPeopleCheck(newList)
                      }
                    }}
                  >
                    <HStack
                      justifyContent="space-between"
                      alignItems="center"
                      key={index}
                    >
                      <HStack space="2" alignItems="center">
                        <Image
                          source={{
                            uri: item?.profile_image,
                          }}
                          h="12"
                          w="12"
                          rounded="full"
                          alt="people"
                        />
                        <Box>
                          <Text
                            size={18 * scaleH}
                            font="montserrat-bold"
                            color={Colors.text}
                          >
                            {item?.username}
                          </Text>
                          <Text
                            font="montserrat-medium"
                            color={Colors.grey1000}
                          >
                            @{item?.username}
                          </Text>
                        </Box>
                      </HStack>
                      <HStack space="3" alignItems="center">
                        <Box
                          backgroundColor={Colors.grey800}
                          p="1"
                          borderRadius="sm"
                        >
                          <Text
                            size={8}
                            color={Colors.white}
                            font="montserrat-bold"
                          >
                            {formatNumber(item?.distance)} km
                          </Text>
                        </Box>
                        <Box>
                          {listPeopleCheck?.length !== 0 &&
                          listPeopleCheck?.filter(
                            (checkItem) => checkItem?.id === item?.id
                          )?.length !== 0 ? (
                            <CircleCheck />
                          ) : (
                            <CircleUncheck />
                          )}
                        </Box>
                      </HStack>
                    </HStack>
                  </TouchableOpacity>
                ))}
              </VStack>
            </ScrollView>
          </Box>
        )}
      </SafeAreaViewCustom>
    </KeyboardAvoidingView>
  )
}

export default TagPeopleScreen
