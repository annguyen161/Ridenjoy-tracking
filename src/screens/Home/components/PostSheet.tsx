import React, {
  Dispatch,
  RefObject,
  SetStateAction,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { Actionsheet, Avatar, Box, Center, HStack, VStack } from 'native-base'
import { ActivityIndicator, Image, TouchableOpacity } from 'react-native'
import { BottomSheetScrollView, BottomSheetModal } from '@gorhom/bottom-sheet'
import RenderHTML from 'react-native-render-html'
import { Text } from '../../../components'
import { useToggleLikePostMutation } from '../../../services/modules/discover'
import { Colors } from '../../../theme/Variables'
import {
  height_screen,
  width_screen,
  scaleH,
  scaleW,
} from '../../../ultis/Dimensions'
import { timePost } from '../../../ultis/DateUtils'
import {
  CommentIcon,
  CycleIcon,
  HeartIcon,
  RunningIcon,
  ShareIcon,
  WalkIcon,
} from '../../../theme/svgs'
import { useSelector } from 'react-redux'
import { accountSelector } from '../../../store/selector/AccountSelector'
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import Share from 'react-native-share'
import { ScrollView } from 'react-native-gesture-handler'
import { Reaction, TypePost } from './PostHome'

export type PostSheetProps = {
  t: Function
  idPost: string
  bottomSheetRef: RefObject<BottomSheetModalMethods>
  bottomSheetCommentRef: RefObject<BottomSheetModalMethods>
  trigger: any
  result: any
  showComment: () => void
  setLiked: Dispatch<SetStateAction<boolean>>
  liked: boolean
  handleShare: () => void
  navigation: any
}

export const PostSheet = ({
  t,
  bottomSheetRef,
  result,
  showComment,
  setLiked,
  liked,
  handleShare,
  navigation,
}: PostSheetProps) => {
  const snapPoints = useMemo(() => ['70%'], [])
  const account = useSelector(accountSelector)
  const [toggleLike, toggleLikeResult] = useToggleLikePostMutation()
  const [modalLike, setModalLike] = useState<boolean>(false)
  const [modalTag, setModalTag] = useState<boolean>(false)

  useEffect(() => {
    if (!result?.isLoading && result?.isSuccess) {
      setLiked(result?.data?.content?.is_like)
    }
  }, [result?.isLoading])

  const caculateLikeCount = () => {
    const likeCount = result?.data?.content?.count_like
    if (result?.data?.content?.is_like) {
      return liked
        ? likeCount
        : toggleLikeResult?.isError
        ? likeCount + 1
        : likeCount - 1
    } else {
      return liked ? likeCount + 1 : likeCount
    }
  }

  const renderPeopleLike = () => {
    if (liked) {
      return caculateLikeCount() === 1
        ? `${account?.username} ${t('home.likes')}`
        : t('home.you', { count: caculateLikeCount() - 1 })
    } else {
      return t('home.like', { count: caculateLikeCount() })
    }
  }

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      style={{ paddingHorizontal: 16 * scaleW, flex: 1 }}
      backdropComponent={() => (
        <Box
          backgroundColor={'rgba(0, 0, 0, .69)'}
          position="absolute"
          height={height_screen}
          width={width_screen}
          top="0"
        />
      )}
    >
      {result?.isLoading ? (
        <Center flex={1}>
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      ) : (
        <>
          {result?.data?.content?.user?.user_type === TypePost.Admin && (
            <BottomSheetScrollView showsVerticalScrollIndicator={false}>
              <Text size={22} font="montserrat-bold" color={Colors.text}>
                {result?.data?.content?.title}
              </Text>
              <HStack
                alignItems="center"
                mt="2.5"
                justifyContent="space-between"
                px="1.5"
              >
                <HStack space="2" alignItems="center">
                  <Image
                    source={{
                      uri: result?.data?.content?.user?.profile_image,
                    }}
                    style={{ width: 40, height: 40 }}
                    borderRadius={20}
                  />
                  <VStack>
                    <Text color={Colors.text} font="montserrat-bold">
                      {result?.data?.content?.user?.username}
                    </Text>
                    <Text color={Colors.textDayTime}>
                      {timePost(result?.data?.content?.created_at)}
                    </Text>
                  </VStack>
                </HStack>
                <VStack space="1">
                  {result?.data?.content?.hash_tag?.map((item, index) => (
                    <Text
                      key={index}
                      size={14}
                      color={Colors.textDayTime}
                      right
                    >
                      #{item?.label}
                    </Text>
                  ))}
                </VStack>
              </HStack>
              <RenderHTML
                contentWidth={width_screen}
                source={{
                  html: result?.data?.content?.content as string,
                }}
              />
            </BottomSheetScrollView>
          )}
          {result?.data?.content?.user?.user_type === TypePost.Customer && (
            <>
              <HStack alignItems="center" pb="2" justifyContent="space-between">
                <HStack space="2" alignItems="center">
                  <Image
                    source={{
                      uri: result?.data?.content?.user?.profile_image,
                    }}
                    style={{ width: 40, height: 40 }}
                    borderRadius={20}
                  />
                  <VStack flex={1} space="0.5">
                    <Text color={Colors.text} font="montserrat-bold">
                      {result?.data?.content?.user?.username}
                    </Text>
                    <HStack alignItems="center" space="1.5">
                      {
                        {
                          cycle: <CycleIcon />,
                          run: <RunningIcon />,
                          walk: <WalkIcon />,
                        }[result?.data?.content?.mode as string]
                      }
                      <Text
                        color={Colors.textDayTime}
                        size={14}
                        numberOfLines={1}
                        style={{ width: '98%' }}
                      >
                        {timePost(result?.data?.content?.created_at)}
                        {!Boolean(result?.data?.content?.is_show_location) &&
                          result?.data?.content?.name_check_in_location && (
                            <Text size={14}>
                              {' '}
                              - {result?.data?.content?.name_check_in_location}
                            </Text>
                          )}
                      </Text>
                    </HStack>
                  </VStack>
                </HStack>
              </HStack>
              <BottomSheetScrollView showsVerticalScrollIndicator={false}>
                <VStack space="2.5">
                  <Text font="montserrat-bold" color={Colors.text} size={20}>
                    {result?.data?.content?.title}
                  </Text>
                  <Text font="montserrat-bold" color={Colors.text}>
                    {result?.data?.content?.content}
                  </Text>
                  <HStack space="2">
                    <VStack>
                      <Text
                        size={14}
                        color={Colors.text}
                        font="montserrat-medium"
                      >
                        {t('ride.distance')}
                      </Text>
                      <Text
                        size={20}
                        color={Colors.text}
                        font="montserrat-bold"
                      >
                        {t('ride.km', {
                          distance: result?.data?.content?.distance,
                        })}
                      </Text>
                    </VStack>
                    <Box width="1px" backgroundColor={Colors.grey1000} />
                    <VStack>
                      <Text
                        size={14}
                        color={Colors.text}
                        font="montserrat-medium"
                      >
                        {t('collectPoint.time')}
                      </Text>
                      <Text
                        size={20}
                        color={Colors.text}
                        font="montserrat-bold"
                      >
                        {t('home.minute', {
                          count: result?.data?.content?.time,
                        })}
                      </Text>
                    </VStack>
                  </HStack>
                  <HStack space="1.5">
                    {result?.data?.content?.hash_tag?.map((item, index) => (
                      <Text
                        key={index}
                        size={14}
                        color={Colors.textDayTime}
                        right
                      >
                        #{item?.label}
                      </Text>
                    ))}
                  </HStack>
                  <ScrollView
                    horizontal
                    contentContainerStyle={{ gap: 12 * scaleW }}
                    showsHorizontalScrollIndicator={false}
                  >
                    {result?.data?.content?.image_route && (
                      <Image
                        source={{
                          uri: result?.data?.content?.image_route,
                        }}
                        style={{
                          width: !result?.data?.content?.images
                            ? width_screen
                            : (width_screen * 2) / 3,
                          height: 270 * scaleH,
                        }}
                        resizeMode="cover"
                      />
                    )}
                    {result?.data?.content?.images?.map((item, index) => (
                      <Image
                      key={index}
                        source={{
                          uri: item,
                        }}
                        style={{
                          width:
                            !result?.data?.content?.image_route &&
                            result?.data?.content?.images?.length === 1
                              ? width_screen
                              : width_screen / 2,
                          height: 270 * scaleH,
                        }}
                        resizeMode="cover"
                        
                      />
                    ))}
                  </ScrollView>
                </VStack>
                {result?.data?.content?.tag_users?.length !== 0 && (
                  <TouchableOpacity onPress={() => setModalTag(true)}>
                    <HStack marginTop="4" alignItems="center" space="1">
                      <Text color={Colors.text} font="montserrat-medium">
                        {t('home.with')}
                      </Text>
                      <Box marginLeft="4">
                        <Avatar.Group
                          _avatar={{
                            size: 'sm',
                          }}
                          max={5}
                        >
                          {result?.data?.content?.tag_users?.map(
                            (item, index: number) => (
                              <Avatar
                                key={index}
                                source={{
                                  uri: item?.profile_image,
                                }}
                              />
                            )
                          )}
                        </Avatar.Group>
                      </Box>
                    </HStack>
                  </TouchableOpacity>
                )}
              </BottomSheetScrollView>
            </>
          )}
          <HStack justifyContent="space-between" mb="3">
            <TouchableOpacity
              onPress={() => setModalLike(true)}
              disabled={!caculateLikeCount()}
            >
              <Text color={Colors.text} font="montserrat-medium">
                {renderPeopleLike()}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={showComment}>
              <Text color={Colors.text} font="montserrat-medium">
                {t('home.comments', {
                  count: result?.data?.content?.count_comment,
                })}
              </Text>
            </TouchableOpacity>
          </HStack>
          <Box
            height="1px"
            mb="3"
            alignSelf="center"
            width={width_screen - 40 * scaleH}
            backgroundColor={Colors.grey1000}
          />
          <HStack justifyContent="space-between" mb="6">
            <TouchableOpacity
              onPress={() => {
                if (account?.loggedIn) {
                  setLiked(!liked)
                  toggleLike({
                    is_like: liked ? Reaction.Unlike : Reaction.Like,
                    id: result?.data?.content?.id,
                  })
                } else {
                  navigation.navigate('SignIn')
                }
              }}
            >
              <HeartIcon fill={liked ? Colors.red1000 : Colors.black} />
            </TouchableOpacity>
            <TouchableOpacity onPress={showComment}>
              <CommentIcon />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                account?.loggedIn
                  ? handleShare()
                  : navigation.navigate('SignIn')
              }}
            >
              <ShareIcon />
            </TouchableOpacity>
          </HStack>
        </>
      )}
      <Actionsheet isOpen={modalTag} onClose={() => setModalTag(false)}>
        <Actionsheet.Content borderRadius="sm">
          <VStack width="full" space="3">
            {result?.data?.content?.tag_users?.map((item, index) => (
              <HStack space="3" key={index}>
                <Image
                  source={{
                    uri: item?.profile_image,
                  }}
                  style={{ width: 40, height: 40 }}
                  borderRadius={20}
                />
                <Box>
                  <Text font="montserrat-bold" color={Colors.text}>
                    {item?.username}
                  </Text>
                  <Text font="montserrat-medium" color={Colors.grey1000}>
                    @{item?.username}
                  </Text>
                </Box>
              </HStack>
            ))}
          </VStack>
        </Actionsheet.Content>
      </Actionsheet>
      <Actionsheet isOpen={modalLike} onClose={() => setModalLike(false)}>
        <Actionsheet.Content borderRadius="sm">
          <VStack width="full" space="3">
            {result?.data?.content?.user_likes?.map((item) => (
              <HStack space="3">
                <Image
                  source={{
                    uri: item?.profile_image,
                  }}
                  style={{ width: 40, height: 40 }}
                  borderRadius={20}
                />
                <Box>
                  <Text font="montserrat-bold" color={Colors.text}>
                    {item?.username}
                  </Text>
                  <Text font="montserrat-medium" color={Colors.grey1000}>
                    @{item?.username}
                  </Text>
                </Box>
              </HStack>
            ))}
          </VStack>
        </Actionsheet.Content>
      </Actionsheet>
    </BottomSheetModal>
  )
}
