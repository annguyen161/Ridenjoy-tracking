import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Box, Center, HStack, Pressable, VStack } from 'native-base'
import {
  ActivityIndicator,
  TouchableOpacity,
  ScrollView as ScrollViewNative,
  Keyboard,
  FlatList,
  Platform,
} from 'react-native'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import {
  HeartIcon,
  CommentIcon,
  ShareIcon,
  CycleIcon,
  RunningIcon,
  WalkIcon,
  HikeIcon,
  FoldableBikeIcon,
  MountainBikeIcon,
  GravelBikeIcon,
  TimeTrialBikeIcon,
  FixieBikeIcon,
  BMXBikeIcon,
  CargoBikeIcon,
  RecumbentBikeIcon,
  TandemBikeIcon,
  UnicycleIcon,
  PennyFarthingIcon,
  SkateboardIcon,
  InlineSkatingIcon,
  KickScooterIcon,
  PMDIcon,
  ElectricBikeIcon,
  PMAIcon,
  MotorisedWheelChairIcon,
  TrainBusIcon,
} from '../../../theme/svgs'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import {
  PostComment,
  PostType,
  useLazyCommentByPostQuery,
  usePostCommentMutation,
  useToggleLikePostMutation,
} from '../../../services/modules/discover'
import ReadMore from '@fawazahmed/react-native-read-more'
import { formatTime, timePost } from '../../../ultis/DateUtils'
import { Comment } from './Comment'
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet'
import { useSelector } from 'react-redux'
import Share from 'react-native-share'
import { accountSelector } from '../../../store/selector/AccountSelector'
import { showToastError } from '../../../ultis/toastUtil'
import { SourceImageType } from '../DetailPostScreen'
import { ThreeDotHorizontal } from '../../../theme/svgs/ThreeDotHorizontal'
import { EditPost } from '../../../theme/svgs/EditPost'
import { DeletePost } from '../../../theme/svgs/DeletePost'
import FastImage from 'react-native-fast-image'
import { getInfoImage } from '../../../ultis/ImageUtils'

export type PostHomeProps = {
  post: PostType
  t: Function
  editable?: boolean
  handleDeletePost?: () => void
  navigation?: any
}

export type PostTypeImage = {
  image: SourceImageType
  sizeImage: SourceImageType[]
  navigation: any
  handleWidthImage: (width: number, height: number) => number
}

export enum TypeComment {
  Popular,
  Lastest,
}

export enum Reaction {
  Unlike,
  Like,
}

export enum TypePost {
  Admin = 'super-admin',
  Customer = 'customer',
}

export const PostHome = ({
  post,
  t,
  navigation,
  editable = false,
  handleDeletePost,
}: PostHomeProps) => {
  const account = useSelector(accountSelector)
  const [liked, setLiked] = useState<boolean>(post?.is_like === Reaction.Like)
  const [listComment, setListComment] = useState<{
    list: PostComment[]
    type: TypeComment
  }>({ list: [], type: TypeComment.Popular })
  const bottomSheetActionPostRef = useRef<BottomSheetModal>(null)
  const scrollViewRef = useRef(null)
  const inputRef = useRef(null)
  const bottomSheetModalRef = useRef<BottomSheetModal>(null)
  const snapPointsActonPost = useMemo(() => ['15%'], [])
  const [postComment, postCommentResult] = usePostCommentMutation()
  const [toggleLike, toggleLikeResult] = useToggleLikePostMutation()
  const [trigger, result] = useLazyCommentByPostQuery()
  const snapPoints = useMemo(() => ['92%'], [])
  const sizeImage: SourceImageType[] = useMemo(() => {
    const allImage =
      post?.image_route && post?.images
        ? [post?.image_route, ...post?.images]
        : !post?.images
        ? [post?.image_route]
        : post?.images
    return allImage?.map((item) => getInfoImage(item))
  }, [])

  useEffect(() => {
    if (postCommentResult?.isError) {
      setListComment({
        type: listComment?.type,
        list: listComment?.list?.filter((_, index) => index !== 0),
      })
      showToastError({
        title: t('toast.failed'),
        message: t('home.failedPostComment'),
      })
    }
    if (postCommentResult?.isSuccess) {
      setListComment({
        type: listComment?.type,
        list: listComment?.list?.map((item, index) =>
          index === 0
            ? {
                ...item,
                id: postCommentResult?.data?.content?.id,
                created_at: postCommentResult?.data?.content?.created_at,
              }
            : item
        ),
      })
    }
  }, [postCommentResult])

  useEffect(() => {
    if (!result?.isFetching && result?.data) {
      if (listComment?.type === TypeComment.Popular) {
        setListComment({
          ...listComment,
          list: [...result?.data?.content?.data]?.sort(
            (a, b) => b.count_like - a.count_like
          ),
        })
      } else {
        setListComment({
          ...listComment,
          list: [...result?.data?.content?.data]?.sort(
            (a, b) => new Date(b.created_at) - new Date(a.created_at)
          ),
        })
      }
    }
  }, [result])

  const caculateLikeCount = () => {
    const likeCount = post?.count_like
    if (post?.is_like) {
      return liked
        ? likeCount
        : toggleLikeResult?.isError
        ? likeCount + 1
        : likeCount - 1
    } else {
      return liked ? likeCount + 1 : likeCount
    }
  }

  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        bottomSheetModalRef.current?.snapToIndex(0)
      }
    )

    return () => {
      keyboardDidHideListener.remove()
    }
  }, [])

  const Input = () => {
    const [comment, setComment] = useState<string>('')
    return (
      <HStack
        width="full"
        px="4"
        alignItems="center"
        pb="4"
        py="2"
        mt="auto"
        backgroundColor={Colors.grey600}
        opacity={result?.isFetching ? 0.5 : 1}
      >
        <FastImage
          source={{
            uri: account?.profile_image,
            cache: FastImage.cacheControl.immutable,
          }}
          style={{
            height: 36 * scaleH,
            width: 36 * scaleH,
            borderRadius: 18 * scaleH,
          }}
        />
        {result?.isFetching ? (
          <Box flex={1} pl="2" pt="3" pb="4">
            <Text font="montserrat-medium" color={Colors.grey1000} size={16}>
              {t('home.addComment')}
            </Text>
          </Box>
        ) : (
          <BottomSheetTextInput
            ref={inputRef}
            style={{
              flex: 1,
              backgroundColor: 'transparent',
              fontFamily: 'Montserrat-Medium',
              paddingHorizontal: 8 * scaleW,
              fontSize: 14 * scaleH,
            }}
            placeholder={t('home.addComment')}
            multiline
            onChangeText={setComment}
            value={comment}
          />
        )}
        <TouchableOpacity
          style={{
            backgroundColor: Colors.green1000,
            borderRadius: 14 * scaleH,
            paddingHorizontal: 12 * scaleW,
            paddingVertical: 4 * scaleH,
            opacity: comment?.length < 1 || comment?.length > 50 ? 0.5 : 1,
          }}
          disabled={comment?.length < 1 || comment?.length > 50}
          onPress={() => {
            Keyboard.dismiss()
            setComment('')
            setListComment({
              ...listComment,
              list: [
                {
                  content: comment,
                  created_at: new Date().toISOString(),
                  is_like: false,
                  count_like: 0,
                  users: {
                    username: account?.username,
                    profile_image: account?.profile_image,
                  },
                },
                ...listComment.list,
              ],
            })
            postComment({ content: comment, post_community_id: post?.id })
          }}
        >
          <Text font="montserrat-bold" color={Colors.white} uppercase>
            {t('home.post')}
          </Text>
        </TouchableOpacity>
      </HStack>
    )
  }

  const PostImage = ({
    image,
    sizeImage,
    navigation,
    handleWidthImage,
  }: PostTypeImage) => {
    const { w, h, uri } = image || {}
    const isInvalidSize = isNaN(w) || isNaN(h)

    return (
      <Pressable
        onPress={() => navigation.navigate('DetailPost', { images: sizeImage })}
      >
        <FastImage
          source={{ uri, cache: FastImage.cacheControl.immutable }}
          style={{
            width: isInvalidSize
              ? width_screen - 36
              : sizeImage?.length === 1
              ? width_screen - 36
              : handleWidthImage(w, h),
            height: isInvalidSize ? 270 * scaleH : 270 * scaleH,
          }}
          resizeMode={
            isInvalidSize
              ? FastImage.resizeMode.contain
              : FastImage.resizeMode.cover
          }
        />
      </Pressable>
    )
  }

  const handleShare = (postId: string) => {
    Share.open({
      url: `https://${process.env.APP_LINKS}/post/${postId}`,
      message: 'Checkout posts about MOVE&JOY here',
      title: 'Checkout posts about MOVE&JOY here',
    })
      .then((res) => {
        console.log(res)
      })
      .catch((err) => {
        err && console.log(err)
      })
  }

  const handleShowComment = () => {
    bottomSheetModalRef.current?.present()
    trigger({ id: post?.id, logged: account?.loggedIn })
  }

  const handleWidthImage = (width: number, height: number) => {
    if (height < width) {
      return width_screen - 60
    } else {
      return 160 * scaleW
    }
  }

  return (
    <Box flex={1}>
      <VStack bgColor="white" shadow="2" space="3" mx="0.5">
        <HStack alignItems="center" space="3" px="3" pt="3">
          <FastImage
            source={{
              uri: post?.user?.profile_image,
              cache: FastImage.cacheControl.immutable,
            }}
            style={{
              height: 48 * scaleH,
              width: 48 * scaleH,
              borderRadius: 24 * scaleH,
            }}
          />
          <VStack flex={1}>
            <HStack justifyContent="space-between" flex={1}>
              <Text font="bold" color={Colors.text}>
                {post?.user?.username}
              </Text>
              {editable && (
                <TouchableOpacity
                  onPress={() => bottomSheetActionPostRef?.current?.present()}
                >
                  <ThreeDotHorizontal />
                </TouchableOpacity>
              )}
            </HStack>
            <HStack alignItems="center" space="1.5">
              {
                {
                  walk: <WalkIcon />,
                  hike: <HikeIcon />,
                  run: <RunningIcon />,
                  cycle: <CycleIcon />,
                  foldable_bike: <FoldableBikeIcon />,
                  mountain_bike: <MountainBikeIcon />,
                  gravel_bike: <GravelBikeIcon />,
                  time_trial_bike: <TimeTrialBikeIcon />,
                  fixie_bike: <FixieBikeIcon />,
                  bmx_bike: <BMXBikeIcon />,
                  cargo_bike: <CargoBikeIcon />,
                  recumbent_bike: <RecumbentBikeIcon />,
                  tandem_bike: <TandemBikeIcon />,
                  unicycle: <UnicycleIcon />,
                  penny_farthing: <PennyFarthingIcon />,
                  skateboard: <SkateboardIcon />,
                  inline_skating: <InlineSkatingIcon />,
                  kick_scooter: <KickScooterIcon />,
                  pmd: <PMDIcon />,
                  electric_bike: <ElectricBikeIcon />,
                  pma: <PMAIcon />,
                  motorised_wheelchair: <MotorisedWheelChairIcon />,
                  train_bus: <TrainBusIcon />,
                }[post?.mode]
              }
              <Text size={14} color={Colors.grey400} numberOfLines={1}>
                {timePost(post?.created_at)}
                {!Boolean(post?.is_show_location) &&
                  post?.name_check_in_location && (
                    <Text size={14}> - {post?.name_check_in_location}</Text>
                  )}
              </Text>
            </HStack>
          </VStack>
        </HStack>
        <Pressable
          onPress={() =>
            navigation.navigate('DetailPost', { images: sizeImage })
          }
        >
          <VStack px="3" space="2">
            <Text
              font="montserrat-bold"
              size={20}
              color={Colors.text}
              numberOfLines={1}
            >
              {post?.title}
            </Text>
            {/* <ReadMore
              numberOfLines={3}
              onSeeMore={() => {}}
              seeMoreStyle={{
                color: Colors.grey400,
                fontFamily: 'Montserrat-Medium',
              }}
              style={{
                color: Colors.text,
                fontFamily: 'Montserrat-Bold',
              }}
            >
              {post?.user?.user_type === TypePost.Admin
                ? post?.short_description
                : post?.content}
            </ReadMore> */}
            <HStack space="2">
              <VStack>
                <Text size={14} color={Colors.text} font="montserrat-medium">
                  {t('ride.distance')}
                </Text>
                <Text size={20} color={Colors.text} font="montserrat-bold">
                  {post?.distance === 0
                    ? '-- km'
                    : t('ride.km', {
                        distance: post?.distance,
                      })}
                </Text>
              </VStack>
              <Box width="1px" backgroundColor={Colors.grey1000} />
              <VStack>
                <Text size={14} color={Colors.text} font="montserrat-medium">
                  {t('collectPoint.time')}
                </Text>
                <Text size={20} color={Colors.text} font="montserrat-bold">
                  {post?.time === 0 ? '-- h -- m' : formatTime(post?.time)}
                </Text>
              </VStack>
              <Box width="1px" backgroundColor={Colors.grey1000} />
              <VStack>
                <Text size={14} color={Colors.text} font="montserrat-medium">
                  {t('onemap.co2Saved')}
                </Text>
                <Text size={20} color={Colors.text} font="montserrat-bold">
                  {post?.distance === 0
                    ? '-- kg'
                    : t('onemap.kg', {
                        value: (Math.floor(post?.distance) * 0.2).toFixed(2),
                      }).toLowerCase()}
                </Text>
              </VStack>
            </HStack>
          </VStack>
        </Pressable>
        <FlatList
          data={sizeImage}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 * scaleW }}
          renderItem={({ item }) => (
            <PostImage
              image={item}
              sizeImage={sizeImage}
              navigation={navigation}
              handleWidthImage={handleWidthImage}
            />
          )}
        />
        <HStack justifyContent="space-between" px="3" mb="2.5">
          <TouchableOpacity
            disabled={toggleLikeResult?.isLoading}
            onPress={async () => {
              if (account?.loggedIn) {
                setLiked(!liked)
                try {
                  await toggleLike({
                    is_like: liked ? Reaction.Unlike : Reaction.Like,
                    id: post?.id,
                  })
                } catch {
                  setLiked(!liked)
                }
              } else {
                navigation.navigate('SignIn')
              }
            }}
          >
            <HStack alignItems="center">
              <HeartIcon fill={liked ? Colors.red1000 : Colors.black} />
              <Text color={Colors.text}>{caculateLikeCount()}</Text>
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleShowComment}>
            <HStack alignItems="center">
              <CommentIcon />
              <Text color={Colors.text}>
                {listComment?.list?.length || Number(post?.count_comment)}
              </Text>
            </HStack>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              account?.loggedIn
                ? handleShare(post.id)
                : navigation.navigate('SignIn')
            }}
          >
            <ShareIcon />
          </TouchableOpacity>
        </HStack>
      </VStack>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        style={{ flex: 1 }}
        index={0}
        snapPoints={snapPoints}
        enablePanDownToClose
        enableOverDrag
        backdropComponent={() => (
          <Box
            backgroundColor={'rgba(0, 0, 0, 0.69)'}
            position="absolute"
            height={height_screen}
            width={width_screen}
            top="0"
          />
        )}
      >
        <Text
          font="montserrat-bold"
          size={18}
          color={Colors.text}
          marginBottom={24 * scaleH}
          marginLeft={16 * scaleW}
          marginTop={12 * scaleH}
        >
          {t('home.comment')}
        </Text>
        <HStack space="4" ml="4">
          <TouchableOpacity
            onPress={() => {
              setListComment({
                ...listComment,
                type: TypeComment.Popular,
              })
              trigger({ id: post?.id, logged: account?.loggedIn })
            }}
          >
            <Text
              font={'montserrat-medium'}
              size={18}
              color={
                listComment?.type === TypeComment.Popular
                  ? Colors.text
                  : Colors.grey1000
              }
              marginBottom={24 * scaleH}
            >
              {t('home.popular')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setListComment({
                ...listComment,
                type: TypeComment.Lastest,
              })
              trigger({ id: post?.id, logged: account?.loggedIn })
            }}
          >
            <Text
              font={'montserrat-medium'}
              size={18}
              color={
                listComment?.type === TypeComment.Lastest
                  ? Colors.text
                  : Colors.grey1000
              }
              marginBottom={24 * scaleH}
            >
              {t('home.latest')}
            </Text>
          </TouchableOpacity>
        </HStack>
        {result?.isFetching ? (
          <Center flex={1}>
            <ActivityIndicator size="large" color={Colors.text} />
          </Center>
        ) : (
          <BottomSheetScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            style={{
              flex: 1,
              paddingHorizontal: 16 * scaleW,
            }}
            onContentSizeChange={() =>
              scrollViewRef.current?.scrollTo({
                y: 0,
                animated: true,
              })
            }
            keyboardShouldPersistTaps="handled"
          >
            <Box w="full" flex={1} pb="4">
              <ScrollViewNative keyboardShouldPersistTaps="handled">
                <VStack space="5">
                  {listComment?.list?.map((item, index) => (
                    <VStack space="3" key={index}>
                      <Comment
                        item={item}
                        postLoading={postCommentResult?.isLoading}
                        index={index}
                        setListComment={setListComment}
                        listComment={listComment}
                      />
                      {index !== listComment?.list?.length - 1 && (
                        <Box
                          height="2px"
                          flex={1}
                          backgroundColor={Colors.borderList}
                        />
                      )}
                    </VStack>
                  ))}
                </VStack>
              </ScrollViewNative>
            </Box>
          </BottomSheetScrollView>
        )}
        {account?.loggedIn && <Input />}
      </BottomSheetModal>
      <BottomSheetModal
        ref={bottomSheetActionPostRef}
        style={{ flex: 1 }}
        index={0}
        snapPoints={snapPointsActonPost}
        backdropComponent={() => (
          <Pressable
            backgroundColor={'rgba(0, 0, 0, 0.69)'}
            position="absolute"
            height={height_screen}
            width={width_screen}
            top="0"
            onPress={() => bottomSheetActionPostRef.current?.close()}
          />
        )}
      >
        <BottomSheetScrollView>
          <VStack space="4" px="4">
            <TouchableOpacity
              onPress={() => {
                bottomSheetActionPostRef?.current?.close()
                navigation.navigate('ShareJoy', {
                  listTagPeople: post?.tag_users,
                  listHashtag: post?.hash_tag,
                  selectLocationJoy: post?.check_in_location,
                  content: post?.content,
                  images: post?.images
                    ? post?.image_route
                      ? [
                          { uri: post?.image_route },
                          ...post?.images?.map((item) => ({ uri: item })),
                        ]
                      : post?.images?.map((item) => ({ uri: item }))
                    : post?.image_route && [{ uri: post?.image_route }],
                  routeMap: {
                    distance: post?.distance,
                    time: post?.time,
                    uriMap: post?.image_route,
                  },
                  nameLocation: post?.name_check_in_location,
                  id: post?.id,
                  mode: post?.mode,
                  title: post?.title,
                  is_show_location: post?.is_show_location,
                })
              }}
            >
              <HStack space="2" alignItems="center">
                <EditPost />
                <Text color={Colors.text} font="montserrat-medium">
                  {t('home.editPost')}
                </Text>
              </HStack>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                handleDeletePost?.()
                bottomSheetActionPostRef?.current?.close()
              }}
            >
              <HStack space="2" alignItems="center">
                <DeletePost />
                <Text color={Colors.text} font="montserrat-medium">
                  {t('home.deletePost')}
                </Text>
              </HStack>
            </TouchableOpacity>
          </VStack>
        </BottomSheetScrollView>
      </BottomSheetModal>
    </Box>
  )
}
