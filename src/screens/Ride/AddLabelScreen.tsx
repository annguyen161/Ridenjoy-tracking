import React, { useEffect, useState } from 'react'
import { Box, HStack, Input, VStack, Center, CloseIcon } from 'native-base'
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
import { ClearCircleIcon } from '../../theme/svgs'
import { randomUtils } from '../../ultis/randomUtils'
import { formatQuantity } from '../../ultis/formatUtils'
import {
  ListHashtagType,
  useListHashtagQuery,
} from '../../services/modules/moment'

const AddLabelScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'AddLabel'>) => {
  const { t } = useTranslation()
  const { data: listHashtag, isLoading } = useListHashtagQuery()
  const [searchValue, setSearchValue] = useState<string>('')
  const [filterData, setFilteredData] = useState<ListHashtagType | undefined>()
  const [listHashtagCheck, setListHashtagCheck] = useState<ListHashtagType>(
    route?.params?.hashtags || []
  )
  const [maxHashTag, setMaxHashTag] = useState<string>('')
  const handleSearch = (text: string) => {
    const filtered = listHashtag?.content?.data?.filter((item) =>
      item?.label?.toLowerCase()?.includes(text?.trim()?.toLowerCase())
    )
    if (text?.trim() === '') {
      return setFilteredData(listHashtag?.content?.data)
    }
    setFilteredData(filtered)
  }

  useEffect(() => {
    if (!isLoading && listHashtag?.content?.data) {
      setFilteredData(listHashtag?.content?.data)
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
              #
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
                route?.params?.setHashtags?.(listHashtagCheck)
                navigation.goBack()
              }}
            />
          </HStack>
        </VStack>
        <Box mb="2">
          <Input
            bgColor="white"
            borderWidth={0}
            placeholder={t('shareJoy.hashtag')}
            textAlign="center"
            fontFamily="Montserrat-Medium"
            fontSize={18}
            value={searchValue}
            onChangeText={(text) => {
              const newText = text.replace(/\s/g, '')
              setSearchValue(newText), handleSearch(text)
            }}
            onBlur={() => {
              if (
                listHashtagCheck?.filter((item) => item?.label === searchValue)
                  ?.length === 0 &&
                searchValue !== ''
              ) {
                if (listHashtagCheck?.length === 3) {
                  setMaxHashTag(`${t('shareJoy.maxHashtag')}`)
                } else {
                  setListHashtagCheck([
                    ...listHashtagCheck,
                    {
                      id: randomUtils().toString(),
                      label: searchValue,
                    },
                  ])
                }
              }
              setSearchValue('')
              setFilteredData(listHashtag?.content?.data)
            }}
          />
        </Box>
        {isLoading ? (
          <Center flex={1}>
            <ActivityIndicator size="large" />
          </Center>
        ) : (
          <Box backgroundColor="white" flex={1}>
            <Box minH="16" px="4" mt="2">
              <HStack space="2" flexWrap="wrap">
                {listHashtagCheck?.map((item, index) => (
                  <Box key={index}>
                    <Box
                      backgroundColor={Colors.grey600}
                      p="2"
                      mb="2"
                      borderRadius="md"
                      mt="1"
                    >
                      <Text font="montserrat-medium">#{item?.label}</Text>
                    </Box>
                    <Box position="absolute" right="-1" top="-0.5">
                      <TouchableOpacity
                        style={{
                          backgroundColor: Colors.bgCloseIcon,
                          padding: 2,
                          borderRadius: 100,
                        }}
                        onPress={() => {
                          maxHashTag && setMaxHashTag('')
                          setListHashtagCheck(
                            listHashtagCheck?.filter(
                              (checkItem) => checkItem?.id !== item?.id
                            )
                          )
                        }}
                      >
                        <CloseIcon size={3} color={Colors.white} />
                      </TouchableOpacity>
                    </Box>
                  </Box>
                ))}
              </HStack>
              <Text font="montserrat-medium" color={Colors.red1000} size={14}>
                {maxHashTag}
              </Text>
            </Box>
            <Box
              height="1px"
              width="full"
              backgroundColor={Colors.text}
              my="2"
            />
            <Text font="medium" color={Colors.text} marginLeft={16 * scaleW}>
              {t('shareJoy.popularHashtag')}
            </Text>
            <ScrollView>
              <VStack space="3" flex={1} mt="4">
                {filterData?.map((item, index) => (
                  <TouchableOpacity
                    onPress={() => {
                      if (listHashtagCheck?.length === 3) {
                        setMaxHashTag(`${t('shareJoy.maxHashtag')}`)
                      } else {
                        setListHashtagCheck([...listHashtagCheck, item])
                      }
                    }}
                    disabled={
                      listHashtagCheck?.filter(
                        (checkItem) => checkItem?.id === item?.id
                      )?.length !== 0
                    }
                  >
                    <HStack
                      justifyContent="space-between"
                      alignItems="center"
                      key={index}
                      opacity={
                        listHashtagCheck?.filter(
                          (checkItem) => checkItem?.id === item?.id
                        )?.length !== 0
                          ? 0.2
                          : 1
                      }
                    >
                      <Text
                        font="montserrat-medium"
                        color={Colors.text}
                        maxWidth="70%"
                        numberOfLines={1}
                      >
                        #{item?.label}
                      </Text>
                      <Text
                        font="montserrat-medium"
                        color={Colors.text}
                        maxWidth="20%"
                        numberOfLines={1}
                      >
                        {formatQuantity(item?.count_use_label as number)}
                      </Text>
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

export default AddLabelScreen
